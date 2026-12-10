export default function MainNav({ items, active = false, onNavigate }) {
  return (
    <nav className={`vf-nav${active ? ' vf-active' : ''}`}>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            {/* `cta`: an item that opens the page's CTA dialog on its forms (the Spanish pilot's "Contacto"). */}
            <a href={item.href} onClick={onNavigate} {...(item.cta ? { 'data-cta-open': 'contact', 'data-cta': item.cta } : {})}>{item.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
