import logo from '../assets/droness-logo.svg?raw';
import { h, svg } from '../lib/dom';

const NAV = [
  { href: '/diensten.html', label: 'Diensten' },
  { href: '/portfolio.html', label: 'Portfolio' },
  { href: '/contact.html', label: 'Contact' },
];

export function Header(currentPath: string): HTMLElement {
  const links = NAV.map((item) =>
    h('li', {}, h('a', {
      href: item.href,
      class: 'nav__link',
      'aria-current': currentPath === item.href ? 'page' : undefined,
    }, item.label)),
  );

  const toggle = h('button', {
    class: 'nav__toggle',
    type: 'button',
    'aria-expanded': 'false',
    'aria-controls': 'site-nav',
  }, 'Menu');

  const nav = h('nav', { class: 'nav', id: 'site-nav', 'aria-label': 'Hoofdmenu' },
    h('ul', { class: 'nav__list' }, ...links),
    h('a', { href: '/offerte.html', class: 'btn btn--solid nav__cta' }, 'Offerte aanvragen'),
  );

  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    toggle.textContent = open ? 'Menu' : 'Sluiten';
    document.body.classList.toggle('nav-open', !open);
  });

  return h('header', { class: 'site-header' },
    h('div', { class: 'container site-header__inner' },
      h('a', { href: '/', class: 'site-header__logo', 'aria-label': 'Droness, naar de homepagina' }, svg(logo, 'logo')),
      toggle,
      nav,
    ),
  );
}
