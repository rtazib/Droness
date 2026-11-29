import { mountLayout } from '../components/layout';
import { ServiceBlock } from '../components/service-block';
import { SERVICES } from '../data/services';
import { h, qs } from '../lib/dom';

mountLayout();

qs('#anchor-nav').append(
  ...SERVICES.map((s) => h('a', { href: `#${s.slug}`, class: 'label link' }, `${s.index} ${s.title}`)),
);
qs('#services').append(...SERVICES.map(ServiceBlock));
