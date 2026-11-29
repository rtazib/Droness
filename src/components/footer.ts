import icon from '../assets/droness-icon.svg?raw';
import { SITE } from '../config';
import { h, svg } from '../lib/dom';

export function Footer(): HTMLElement {
  const year = new Date().getFullYear();
  return h('footer', { class: 'site-footer' },
    h('div', { class: 'container site-footer__grid' },
      h('div', { class: 'site-footer__brand' },
        svg(icon, 'footer-icon spin-slow'),
        h('p', { class: 'serif site-footer__claim' }, 'Jouw project op een hoger niveau.'),
      ),
      h('div', {},
        h('p', { class: 'label' }, 'Contact'),
        h('a', { href: `mailto:${SITE.email}` }, SITE.email), h('br'),
        h('a', { href: `tel:${SITE.phone.replace(/\s/g, '')}` }, SITE.phone),
      ),
      h('div', {},
        h('p', { class: 'label' }, 'Regio'),
        h('p', {}, SITE.region),
      ),
      h('div', {},
        h('p', { class: 'label' }, 'Volg'),
        h('a', { href: SITE.instagram }, 'Instagram'), h('br'),
        h('a', { href: SITE.linkedin }, 'LinkedIn'),
      ),
    ),
    h('div', { class: 'container site-footer__legal' },
      h('span', {}, `© ${year} ${SITE.name}`),
      h('span', {}, `Btw ${SITE.vat}`),
      h('span', {}, 'Vluchten door een gecertificeerde dronepiloot'),
    ),
  );
}
