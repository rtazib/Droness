import type { PortfolioItem } from '../types';
import { h } from '../lib/dom';

/** Fullscreen viewer with keyboard support (Esc, ←, →). Uses the native <dialog>. */
export function createLightbox(items: PortfolioItem[]) {
  let index = 0;

  const img = h('img', { class: 'lightbox__img bw', alt: '' });
  const caption = h('p', { class: 'lightbox__caption label' });
  const counter = h('span', { class: 'label' });
  const prev = h('button', { class: 'lightbox__btn', type: 'button', 'aria-label': 'Vorige foto' }, '←');
  const next = h('button', { class: 'lightbox__btn', type: 'button', 'aria-label': 'Volgende foto' }, '→');
  const close = h('button', { class: 'lightbox__close label', type: 'button' }, 'Sluiten ×');

  const dialog = h('dialog', { class: 'lightbox', 'aria-label': 'Foto bekijken' },
    h('div', { class: 'lightbox__bar' }, counter, close),
    h('div', { class: 'lightbox__stage' }, prev, img, next),
    caption,
  );
  document.body.append(dialog);

  function render(): void {
    const item = items[index];
    if (!item) return;
    img.src = item.src;
    img.alt = `${item.title}, ${item.location}`;
    caption.textContent = `${item.title} — ${item.location}`;
    counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  }

  function go(step: number): void {
    index = (index + step + items.length) % items.length;
    render();
  }

  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  });

  return {
    open(id: string, list: PortfolioItem[] = items): void {
      items = list;
      index = Math.max(0, items.findIndex((i) => i.id === id));
      render();
      dialog.showModal();
    },
  };
}
