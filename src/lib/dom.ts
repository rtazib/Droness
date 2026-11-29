// Tiny helper to build DOM elements without a framework.
// Later this becomes JSX (React) or a template (Angular).

type Attrs = Record<string, string | boolean | number | undefined | null>;
type Child = Node | string | null | undefined | false;

export function h<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Attrs = {},
  ...children: Child[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === undefined || value === null || value === false) continue;
    if (value === true) el.setAttribute(key, '');
    else el.setAttribute(key, String(value));
  }
  for (const child of children) {
    if (child === null || child === undefined || child === false) continue;
    el.append(child);
  }
  return el;
}

/** Inline an SVG string so it can inherit `color` via currentColor. */
export function svg(markup: string, className = ''): HTMLElement {
  const wrap = h('span', { class: `svg ${className}`.trim(), 'aria-hidden': 'true' });
  wrap.innerHTML = markup; // markup comes from our own bundled asset, not from user input
  return wrap;
}

export function qs<T extends Element>(selector: string, root: ParentNode = document): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Element not found: ${selector}`);
  return el;
}
