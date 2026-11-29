import type { PortfolioItem } from '../types';
import { h } from '../lib/dom';
import { getService } from '../data/services';

export function PortfolioCard(item: PortfolioItem, onOpen: (id: string) => void): HTMLElement {
  const btn = h('button', { class: 'card', type: 'button', 'data-id': item.id },
    h('span', { class: 'card__media' },
      h('img', { src: item.src, alt: `${item.title}, ${item.location}`, loading: 'lazy', class: 'bw' }),
    ),
    h('span', { class: 'card__meta' },
      h('span', { class: 'card__title' }, item.title),
      h('span', { class: 'label' }, `${getService(item.category)?.title ?? ''} · ${item.location}`),
    ),
  );
  btn.addEventListener('click', () => onOpen(item.id));
  return btn;
}

/** Horizontal scroll strip, inspired by the OODA / Bovenbouw homepages. */
export function PortfolioStrip(items: PortfolioItem[], onOpen: (id: string) => void): HTMLElement {
  const track = h('div', { class: 'strip__track', tabindex: '0', 'aria-label': 'Geselecteerd werk, scroll horizontaal' },
    ...items.map((i) => PortfolioCard(i, onOpen)),
  );
  const scroll = (dir: number) => track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: 'smooth' });
  const prev = h('button', { class: 'strip__arrow', type: 'button', 'aria-label': 'Scroll naar links' }, '←');
  const next = h('button', { class: 'strip__arrow', type: 'button', 'aria-label': 'Scroll naar rechts' }, '→');
  prev.addEventListener('click', () => scroll(-1));
  next.addEventListener('click', () => scroll(1));

  return h('div', { class: 'strip' },
    h('div', { class: 'container strip__head' },
      h('p', { class: 'label label--dot' }, 'Geselecteerd werk'),
      h('div', { class: 'strip__controls' }, prev, next, h('a', { href: '/portfolio.html', class: 'label link' }, 'Alles bekijken →')),
    ),
    track,
  );
}
