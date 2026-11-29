import { mountLayout } from '../components/layout';
import { PortfolioStrip } from '../components/portfolio';
import { createLightbox } from '../components/lightbox';
import { PORTFOLIO } from '../data/portfolio';
import { SERVICES } from '../data/services';
import { h, qs } from '../lib/dom';

mountLayout();

// Typewriter effect on the headline (nod to OODA). Skipped when the user prefers reduced motion.
const typed = qs<HTMLElement>('#typed');
const fullText = typed.dataset.text ?? '';
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  typed.textContent = '';
  let i = 0;
  const tick = () => {
    typed.textContent = fullText.slice(0, ++i);
    if (i < fullText.length) setTimeout(tick, 45);
  };
  setTimeout(tick, 300);
}

// Selected work strip
const featured = PORTFOLIO.filter((p) => p.featured);
const lightbox = createLightbox(featured);
qs('#strip').append(PortfolioStrip(featured, (id) => lightbox.open(id)));

// Numbered service list
qs('#service-list').append(
  ...SERVICES.map((s) =>
    h('li', { class: 'service-row', 'data-reveal': true },
      h('a', { href: `/diensten.html#${s.slug}` },
        h('span', { class: 'label' }, s.index),
        h('span', { class: 'serif service-row__title' }, s.title),
        h('span', { class: 'service-row__text' }, s.tagline),
        h('span', { class: 'service-row__arrow', 'aria-hidden': 'true' }, '→'),
      ),
    ),
  ),
);
