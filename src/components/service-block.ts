import type { Service } from '../types';
import { h } from '../lib/dom';

function ServiceVideo(service: Service): HTMLElement {
  if (service.video) {
    return h('figure', { class: 'video' },
      h('video', {
        src: service.video,
        poster: service.poster,
        controls: true,
        preload: 'none',
        playsinline: true,
        'aria-label': `Video over ${service.title}`,
      }),
    );
  }
  // No video yet: show the poster with a clear placeholder label.
  return h('figure', { class: 'video video--pending' },
    h('img', { src: service.poster, alt: '', loading: 'lazy', class: 'bw' }),
    h('figcaption', { class: 'video__badge label' }, 'Video volgt'),
  );
}

export function ServiceBlock(service: Service): HTMLElement {
  return h('article', { class: 'service', id: service.slug, 'data-reveal': true },
    ServiceVideo(service),
    h('div', { class: 'service__body' },
      h('p', { class: 'label' }, `${service.index} / Dienst`),
      h('h2', { class: 'serif service__title' }, service.title),
      h('p', { class: 'service__tagline' }, service.tagline),
      h('div', { class: 'service__cols' },
        h('div', {},
          h('h3', { class: 'label' }, 'Voor wie'),
          h('ul', { class: 'list' }, ...service.forWho.map((x) => h('li', {}, x))),
        ),
        h('div', {},
          h('h3', { class: 'label' }, 'Wat u krijgt'),
          h('ul', { class: 'list' }, ...service.deliverables.map((x) => h('li', {}, x))),
        ),
      ),
      h('a', { class: 'btn', href: `/offerte.html?dienst=${service.slug}` }, `Offerte voor ${service.title.toLowerCase()}`),
    ),
  );
}
