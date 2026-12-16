import Header from '../layout/Header';
import LocalizedFooter from '../layout/LocalizedFooter';
import BuyHero from '../buy/BuyHero';
import ProductIntro from '../buy/ProductIntro';
import TechnicalSpecs from '../buy/TechnicalSpecs';
import EggComparison from '../buy/EggComparison';
import ProductFormats from '../buy/ProductFormats';
import IndustrialManufacturers from '../buy/IndustrialManufacturers';
import HowToBuy from '../buy/HowToBuy';
import ProductFaq from '../buy/ProductFaq';
import ContactSection from '../buy/ContactSection';
import { buyAnswersFaq } from '../../data/resources/buy-answers';

export default function BuyTemplate({ nativeContent }) {
  const page = nativeContent.page || {};
  const pageId = page.elementorPageId || '85';
  const currentLanguage = page.currentLanguage || 'EN';
  const locale = page.locale || 'en-GB';
  // EN/FR/DE only: null for the other languages.
  const answers = buyAnswersFaq(locale.slice(0, 2));

  return (
    <>
      {/* This page's own Elementor CSS (not loaded globally) + Turnstile origin. */}
      <link rel="stylesheet" href={`/wp-content/uploads/elementor/css/post-${pageId}.css`} precedence="page" />
      <link rel="preconnect" href="https://challenges.cloudflare.com" />
      <div className={`elementor elementor-${pageId}`} data-native-shell="header">
        <Header
          languages={nativeContent.languages}
          current={currentLanguage}
          elementIds={page.headerIds}
          navigation={nativeContent.navigation}
          logoHref={page.logoHref}
        />
      </div>

      <main data-elementor-type="wp-page" data-elementor-id={pageId} className={`elementor elementor-${pageId}`}>
        <BuyHero content={nativeContent.hero} locale={locale.slice(0, 2)} />
        {/* The short answers before ordering (EN/FR/DE, November 2026), in the page's own FAQ style. */}
        {answers ? <ProductFaq content={answers} split={2} /> : null}
        <ProductIntro content={nativeContent.intro} />
        <TechnicalSpecs content={nativeContent.technical} />
        <EggComparison content={nativeContent.comparison} />
        <ProductFormats content={nativeContent.formats} />
        <IndustrialManufacturers content={nativeContent.industrial} />
        {/* Spanish has no shop: its Products page has no partner logos (16 December 2026). */}
        {nativeContent.howToBuy ? <HowToBuy content={nativeContent.howToBuy} /> : null}
        <ProductFaq content={nativeContent.faq} />
        <ContactSection content={nativeContent.contact} />
      </main>

      <div className="elementor elementor-76" data-native-shell="footer">
        <LocalizedFooter content={nativeContent.footer} locale={locale} />
      </div>
    </>
  );
}
