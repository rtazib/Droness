import { mountLayout } from '../components/layout';
import { SITE } from '../config';
import { h, qs } from '../lib/dom';

mountLayout();

const rows: [string, Node][] = [
  ['E-mail', h('a', { href: `mailto:${SITE.email}` }, SITE.email)],
  ['Telefoon', h('a', { href: `tel:${SITE.phone.replace(/\s/g, '')}` }, SITE.phone)],
  ['Regio', document.createTextNode(SITE.region)],
  ['Btw', document.createTextNode(SITE.vat)],
];

qs('#contact-list').append(
  ...rows.flatMap(([term, value]) => [h('dt', { class: 'label' }, term), h('dd', {}, value)]),
);
