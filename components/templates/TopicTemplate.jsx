import PackFinder from '../applications/PackFinder';
import NovCalculator from '../applications/NovCalculator';
import Header from '../layout/Header';
import LocalizedFooter from '../layout/LocalizedFooter';
import RecipeProductCTA from '../recipes/RecipeProductCTA';
import FiguresTable from '../applications/FiguresTable';
import FaqSection from '../applications/FaqSection';
import WhereToBuy from '../applications/WhereToBuy';
import CtaContact from '../applications/CtaContact';
import CocktailCards from '../applications/CocktailCards';
import StockistList from '../applications/StockistList';
import EnquiryLinks from '../applications/EnquiryLinks';
import AwardBadge from '../applications/AwardBadge';
import UpdatedDate from '../applications/UpdatedDate';
import { localeChrome, switcherLanguages } from '../../data/locale-chrome';
import { homeRecipeProductCta, recipeProductCta } from '../../data/recipe-product-cta';
import { applicationJsonLd, jsonLdHtml } from '../../lib/application-jsonld';
import { isProfessionalRoute } from '../../data/applications/routes';

// Topic page of a set-2 section (professionals, reference, egg substitutes, where to buy):
// the guides' recipe design and card order (copy + purchase block, key figures, FAQ + links).
// Where-to-buy pages carry the stockist list of their country instead of the purchase block.
export default function TopicTemplate({ page, nativeContent: content, translations }) {
  const locale = content.locale || page.locale || 'en';
  const chrome = localeChrome(locale, content.route);
  const home = content.audience === 'consumer';
  // No product band on the Spanish pilot: it would link the Products page, and Spanish has no public one.
  const cta = locale === 'es' ? null : home ? homeRecipeProductCta(locale) : recipeProductCta(locale);
  const modal = (content.whereToBuy || content.stockists)?.cta?.modal;
  const openLabel = cta && modal && (home ? cta.action.label : modal.open);
  const heroImage = content.heroImage === false ? null : content.heroImage || content.seo.image;
  // The professional section also shows the award under its first button and its enquiry form (the purchase block shows
  // it on every page).
  const award = isProfessionalRoute(locale, content.route) ? locale : null;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(content.jsonLd || applicationJsonLd(content, { type: content.type === 'topic-index' ? 'CollectionPage' : 'WebPage' })) }} />
      <link rel="stylesheet" href="/wp-content/uploads/elementor/css/post-87.css" precedence="page" />
      {heroImage ? <link rel="preload" as="image" href={heroImage} fetchPriority="high" /> : null}
      <div className="elementor elementor-76" data-native-shell="header">
        <Header
          languages={switcherLanguages(locale, translations)}
          current={chrome.current}
          navigation={chrome.navigation}
          logoHref={chrome.logoHref}
        />
      </div>

      <main className={`va-recipe va-guide va-guide-topic${heroImage ? '' : ' va-recipe--no-photo'}`} data-page-type={content.type} data-locale={locale} data-section={content.section} data-topic={content.key || undefined}>
        {heroImage ? (
          <div className="va-recipe-hero" style={{ backgroundImage: `url("${heroImage}")` }} role="img" aria-label={content.hero.title}>
            {content.heroLogo ? <img className="va-guide-hero-logo" src={content.heroLogo} alt="VERY AQUAFABA" width="800" height="114" /> : null}
          </div>
        ) : null}

        <article className="va-recipe-body">
          <nav className="va-guide-breadcrumbs" aria-label={{ en: 'Breadcrumb', fr: 'Fil d’Ariane', de: 'Brotkrümelnavigation', nl: 'Kruimelpad', es: 'Ruta de navegación' }[locale]}>
            <ol>
              {content.breadcrumbs.map((b, i) => (
                <li key={b.href}>
                  {i < content.breadcrumbs.length - 1 ? <a href={b.href}>{b.name}</a> : <span aria-current="page">{b.name}</span>}
                </li>
              ))}
            </ol>
          </nav>

          <p className="va-guide-eyebrow">{content.hero.eyebrow}</p>
          <h1 className="va-recipe-title">{content.hero.title}</h1>
          {/* The November expansion pages carry an intro of several paragraphs in HTML (generated copy). */}
          {content.hero.html ? (
            <div className="va-recipe-lead va-recipe-lead--html">
              <div dangerouslySetInnerHTML={{ __html: content.hero.html }} />
              <p>
                <UpdatedDate locale={locale} />
              </p>
            </div>
          ) : (
            <p className="va-recipe-lead">
              {content.hero.textHtml ? <span dangerouslySetInnerHTML={{ __html: content.hero.textHtml }} /> : content.hero.text}{' '}
              <UpdatedDate locale={locale} />
            </p>
          )}

          <CtaContact cta={(content.whereToBuy || content.stockists)?.cta} text={content.cta?.text} award={award} />

          {/* A country with confirmed listings shows them first: they are the answer. */}
          {content.stockists?.items?.length ? <StockistList content={content.stockists} /> : null}

          {content.sections.map((section) => (
            <section className="va-recipe-section" key={section.id}>
              <h2>{section.title}</h2>
              {section.type === 'pack-finder' ? <PackFinder data={section.data} />
                : section.type === 'nov-tool' ? <NovCalculator kind={section.kind} facts={section.facts} t={section.strings} localeTag={section.localeTag} />
                  : <div dangerouslySetInnerHTML={{ __html: section.html }} />}
            </section>
          ))}

          {content.stockists && !content.stockists.items?.length ? <StockistList content={content.stockists} /> : null}
          {content.whereToBuy ? <WhereToBuy content={content.whereToBuy} /> : null}
          {content.responsible ? <p className="va-guide-responsible">{content.responsible}</p> : null}
        </article>
        {content.cocktailCards ? <CocktailCards content={content.cocktailCards} /> : null}

        {content.figures ? (
          <div className="va-recipe-body va-guide-card">
            <FiguresTable figures={content.figures} packs={content.packs} storage={content.storage} />
          </div>
        ) : null}

        <div className="va-recipe-body va-guide-card">
          <FaqSection faq={content.faq} />
          <section className="va-recipe-section va-guide-related">
            <h2>{content.related.title}</h2>
            <ul>
              {content.related.items.map((item) => (
                <li key={item.href}><a href={item.href}>{item.label}</a></li>
              ))}
            </ul>
          </section>
        </div>

        {/* The B2B enquiry closes the page: its own card at the foot, form always open; the CTA
            under the lead scrolls to it. */}
        {content.enquiryCard ? (
          <div className="va-recipe-body va-guide-card va-guide-enquiry-card">
            <section className="va-recipe-section">
              <h2>{content.enquiryCard.title}</h2>
              {content.enquiryCard.text ? <p>{content.enquiryCard.text}</p> : null}
              <EnquiryLinks enquiry={content.enquiryCard.form} contact={content.enquiryCard.contact} alwaysOpen />
              {award ? <AwardBadge locale={award} /> : null}
            </section>
          </div>
        ) : null}
      </main>

      {cta ? (
        <div className="elementor elementor-87" data-elementor-type="wp-page" data-elementor-id="87">
          <RecipeProductCTA content={cta} openLabel={openLabel} />
        </div>
      ) : null}

      <div className="elementor elementor-76" data-native-shell="footer">
        <LocalizedFooter content={chrome.footer} locale={locale} />
      </div>
    </>
  );
}
