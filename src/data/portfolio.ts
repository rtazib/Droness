import type { PortfolioItem } from '../types';

// TODO: replace the placeholder images in /public/images/portfolio with real photos.
// Color photos are fine: the CSS shows them in black and white.
export const PORTFOLIO: PortfolioItem[] = [
  { id: 'p01', src: '/images/portfolio/p01.jpg', title: 'Woonproject', location: 'Antwerpen', category: 'vastgoed', featured: true },
  { id: 'p02', src: '/images/portfolio/p02.jpg', title: 'Werfopvolging fase 2', location: 'Kapellen', category: 'bouw', featured: true },
  { id: 'p03', src: '/images/portfolio/p03.jpg', title: 'Villa in het groen', location: 'Brasschaat', category: 'vastgoed', featured: true },
  { id: 'p04', src: '/images/portfolio/p04.jpg', title: 'Paviljoen', location: 'Schoten', category: 'architectuur', featured: true },
  { id: 'p05', src: '/images/portfolio/p05.jpg', title: 'Stadsvernieuwing', location: 'Antwerpen', category: 'architectuur', featured: true },
  { id: 'p06', src: '/images/portfolio/p06.jpg', title: 'Renovatie dak', location: 'Ekeren', category: 'bouw', featured: false },
  { id: 'p07', src: '/images/portfolio/p07.jpg', title: 'Appartementen', location: 'Mortsel', category: 'vastgoed', featured: false },
  { id: 'p08', src: '/images/portfolio/p08.jpg', title: 'Hoeve', location: 'Kalmthout', category: 'architectuur', featured: false },
  { id: 'p09', src: '/images/portfolio/p09.jpg', title: 'Kavel met bos', location: 'Essen', category: 'vastgoed', featured: false },
  { id: 'p10', src: '/images/portfolio/p10.jpg', title: 'Nieuwbouw kantoor', location: 'Wommelgem', category: 'bouw', featured: false },
];
