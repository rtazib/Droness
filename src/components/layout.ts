import '@fontsource-variable/archivo/standard.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/ibm-plex-mono/400.css';
import '../styles/tokens.css';
import '../styles/base.css';
import '../styles/components.css';

import { Header } from './header';
import { Footer } from './footer';

/** Mounts the shared header and footer around each page's <main>. */
export function mountLayout(): void {
  const path = window.location.pathname === '/' ? '/index.html' : window.location.pathname;
  document.body.prepend(Header(path));
  document.body.append(Footer());
  revealOnScroll();
}

/** Fades elements with [data-reveal] in when they enter the viewport. */
function revealOnScroll(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15 });
  items.forEach((el) => io.observe(el));
}
