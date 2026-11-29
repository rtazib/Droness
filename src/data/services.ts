import type { Service, ServiceSlug } from '../types';

export const SERVICES: Service[] = [
  {
    slug: 'vastgoed',
    index: '01',
    title: 'Vastgoed',
    tagline: 'Een woning of project verkoopt beter wanneer je de ligging ziet.',
    forWho: ['Vastgoedmakelaars', 'Projectontwikkelaars', 'Particuliere verkopers'],
    deliverables: [
      "Luchtfoto's van pand, perceel en omgeving",
      'Korte video voor de verkoopadvertentie en sociale media',
      'Bewerkte beelden binnen 5 werkdagen',
    ],
    video: null,
    poster: '/images/services/vastgoed-poster.jpg',
  },
  {
    slug: 'bouw',
    index: '02',
    title: '(Ver)bouw',
    tagline: 'Volg uw werf vanuit de lucht, van de eerste graafwerken tot de oplevering.',
    forWho: ['Aannemers', 'Bouwheren', 'Architecten die een werf opvolgen'],
    deliverables: [
      "Vaste camerastandpunten, zodat u de voortgang kunt vergelijken",
      'Eenmalig of periodiek (wekelijks, maandelijks of per fase)',
      'Timelapse-video bij de oplevering',
    ],
    video: null,
    poster: '/images/services/bouw-poster.jpg',
  },
  {
    slug: 'architectuur',
    index: '03',
    title: 'Architectuur',
    tagline: 'Architecturale beelden die vorm, materiaal en licht laten spreken.',
    forWho: ['Architectenbureaus', 'Ontwerpers', 'Bedrijven met een opvallend gebouw'],
    deliverables: [
      "Luchtfoto's en foto's op ooghoogte",
      'Beelden voor portfolio, wedstrijden en publicaties',
      'Shoot gepland op het beste licht van de dag',
    ],
    video: null,
    poster: '/images/services/architectuur-poster.jpg',
  },
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function isServiceSlug(value: string): value is ServiceSlug {
  return SERVICES.some((s) => s.slug === value);
}
