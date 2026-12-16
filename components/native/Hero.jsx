import { imageSize } from '../../lib/image-size';

// `breadcrumbs` (set-2 applications index) sit inside the head block, above the eyebrow,
// with the top padding reduced so the eyebrow keeps the height it has on the Resources hub.
export default function Hero({ hero, titleAs: TitleTag = 'h1', titleClass, breadcrumbs = null }) {
  if (!hero) return null;

  return (
    <section className={`va-hero${breadcrumbs ? ' va-hero--crumbs' : ''}`}>
      <div className="va-container va-hero-grid">
        <div className="va-hero-copy">
          {breadcrumbs ? (
            <nav className="va-guide-breadcrumbs va-page-breadcrumbs" aria-label="Breadcrumb">
              <ol>
                {breadcrumbs.map((b, i) => (
                  <li key={b.href}>
                    {i < breadcrumbs.length - 1 ? <a href={b.href}>{b.name}</a> : <span aria-current="page">{b.name}</span>}
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}
          {hero.eyebrow ? <p className="va-eyebrow">{hero.eyebrow}</p> : null}
          <TitleTag className={titleClass}>{hero.title}</TitleTag>
          {hero.textHtml ? <p className="va-hero-text" dangerouslySetInnerHTML={{ __html: hero.textHtml }} /> : hero.text ? <p className="va-hero-text">{hero.text}</p> : null}
          {hero.href ? <a className="va-button" href={hero.href}>{hero.label || 'Discover'}</a> : null}
          {hero.links?.length ? (
            <nav className="va-hero-links">
              {hero.links.map((l) => <a key={l.href} className="va-button" href={l.href}>{l.label}</a>)}
            </nav>
          ) : null}
        </div>
        {hero.image ? (
          <div className="va-hero-media">
            <img src={hero.image.src} {...imageSize(hero.image.src)} alt={hero.image.alt || hero.title || ''} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
