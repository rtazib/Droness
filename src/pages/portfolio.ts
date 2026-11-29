import { mountLayout } from '../components/layout';
import { PortfolioCard } from '../components/portfolio';
import { createLightbox } from '../components/lightbox';
import { PORTFOLIO } from '../data/portfolio';
import { SERVICES, isServiceSlug } from '../data/services';
import type { PortfolioCategory } from '../types';
import { h, qs } from '../lib/dom';

mountLayout();

type Filter = PortfolioCategory | 'alles';

const gallery = qs<HTMLElement>('#gallery');
const filtersEl = qs<HTMLElement>('#filters');
const lightbox = createLightbox(PORTFOLIO);

// Filter state lives in the URL (?filter=bouw) so a filtered view can be shared.
const initial = new URLSearchParams(location.search).get('filter') ?? 'alles';
let active: Filter = isServiceSlug(initial) ? initial : 'alles';

const options: { value: Filter; label: string }[] = [
  { value: 'alles', label: 'Alles' },
  ...SERVICES.map((s) => ({ value: s.slug as Filter, label: s.title })),
];

function render(): void {
  const items = active === 'alles' ? PORTFOLIO : PORTFOLIO.filter((p) => p.category === active);

  filtersEl.replaceChildren(
    ...options.map((o) => {
      const btn = h('button', {
        type: 'button',
        class: 'filter label',
        'aria-pressed': String(o.value === active),
      }, `${o.label} (${o.value === 'alles' ? PORTFOLIO.length : PORTFOLIO.filter((p) => p.category === o.value).length})`);
      btn.addEventListener('click', () => {
        active = o.value;
        const url = new URL(location.href);
        if (active === 'alles') url.searchParams.delete('filter');
        else url.searchParams.set('filter', active);
        history.replaceState(null, '', url);
        render();
      });
      return btn;
    }),
  );

  gallery.replaceChildren(...items.map((item) => PortfolioCard(item, (id) => lightbox.open(id, items))));
}

render();
