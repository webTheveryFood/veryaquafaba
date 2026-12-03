import Header from '../layout/Header';
import LocalizedFooter from '../layout/LocalizedFooter';
import RecipeProductCTA from '../recipes/RecipeProductCTA';
import { localeChrome, switcherLanguages } from '../../data/locale-chrome';
import { recipeProductCta } from '../../data/recipe-product-cta';
import { applicationForRecipe, ctaDialog } from '../../data/applications';
import { RECIPE_TO_APPLICATION } from '../../data/applications/ui';
import CtaDialog from '../applications/CtaDialog';
import CtaContact from '../applications/CtaContact';
import { jsonLdHtml, originalRecipeJsonLd } from '../../lib/application-jsonld';
import { contentSeoDescriptions, descriptionFromContent } from '../../data/content-seo';

// Native, self-styled recipe page: full-bleed hero photo, title, the recipe
// content (ingredients / method / tips), and the localized "go pro" product
// block — mirroring the frozen Elementor design without any snapshot.
export default function RecipeDetailTemplate({ page, nativeContent, translations }) {
  const locale = nativeContent.locale || page.locale || 'en';
  const chrome = localeChrome(locale);
  const { hero, sections = [], heroImage } = nativeContent;
  const cta = recipeProductCta(locale);
  const application = applicationForRecipe(page.translationKey, locale);
  // The CTA dialog (13 October 2026): the product block's button opens it, as on the guides.
  const dialog = ctaDialog(locale, { key: RECIPE_TO_APPLICATION[page.translationKey] || null, label: hero.title, route: page.route });
  // Invisible Recipe markup (December 2026): the same description as the page's meta tag.
  const recipeLd = originalRecipeJsonLd(page.route, nativeContent,
    contentSeoDescriptions[page.route] || nativeContent.seo?.description || descriptionFromContent(nativeContent));

  return (
    <>
      {recipeLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdHtml(recipeLd) }} /> : null}
      {/* Recipe pages use the post-87 Elementor CSS (not loaded globally) + preload of the hero photo (LCP). */}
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

      <main className={`va-recipe${heroImage ? '' : ' va-recipe--no-photo'}`}>
        {heroImage ? (
          <div
            className="va-recipe-hero"
            style={{ backgroundImage: `url("${heroImage}")` }}
            role="img"
            aria-label={hero.title}
          />
        ) : null}

        <article className="va-recipe-body">
          <h1 className="va-recipe-title va-recipe-title--h2">{hero.title}</h1>
          {hero.text ? <p className="va-recipe-lead">{hero.text}</p> : null}
          <CtaContact cta={dialog} />

          {sections.map((section, index) => (
            <section className="va-recipe-section" key={section.title || index}>
              {section.title ? <h2>{section.title}</h2> : null}
              {section.html ? <div dangerouslySetInnerHTML={{ __html: section.html }} /> : null}
            </section>
          ))}
          {application ? (
            <p className="va-recipe-related"><a href={application.href}>{application.label}</a></p>
          ) : null}
        </article>
      </main>

      {cta ? (
        <div className="elementor elementor-87" data-elementor-type="wp-page" data-elementor-id="87">
          <RecipeProductCTA content={cta} openLabel={dialog?.modal.open} />
          {dialog ? <CtaDialog content={dialog} /> : null}
        </div>
      ) : null}

      <div className="elementor elementor-76" data-native-shell="footer">
        <LocalizedFooter content={chrome.footer} locale={locale} />
      </div>
    </>
  );
}
