import type { FieldErrors, QuoteRequest } from '../types';
import { isServiceSlug } from '../data/services';

/**
 * The form only talks to this interface. Today it uses LocalQuoteService (no backend).
 * Later you only swap the implementation for HttpQuoteService (or an Angular service /
 * React hook) and the rest of the site stays the same.
 */
export interface QuoteService {
  submit(request: QuoteRequest): Promise<{ id: string }>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Pure validation function: no DOM, so it can be reused 1-to-1 in React, Angular or a backend. */
export function validateQuote(q: QuoteRequest): FieldErrors {
  const e: FieldErrors = {};
  if (q.name.trim().length < 2) e.name = 'Vul uw naam in.';
  if (!EMAIL_RE.test(q.email.trim())) e.email = 'Vul een geldig e-mailadres in.';
  if (q.phone && !/^[+\d][\d\s/.-]{7,}$/.test(q.phone.trim())) e.phone = 'Dit telefoonnummer lijkt niet te kloppen.';
  if (!isServiceSlug(q.service)) e.service = 'Kies een dienst.';
  if (q.usage.length === 0) e.usage = 'Kies minstens één toepassing.';
  if (q.location.trim().length < 2) e.location = 'Vul de gemeente of het adres van de opname in.';
  if (q.service === 'bouw' && !q.frequency) e.frequency = 'Kies hoe vaak we moeten vliegen.';
  if (q.message.trim().length < 20) e.message = 'Beschrijf uw project in minstens 20 tekens.';
  if (!q.consent) e.consent = 'U moet akkoord gaan om de aanvraag te versturen.';
  return e;
}

/** Temporary implementation: saves in localStorage so you can test the flow without a server. */
export class LocalQuoteService implements QuoteService {
  private readonly key = 'droness.quotes';

  async submit(request: QuoteRequest): Promise<{ id: string }> {
    await new Promise((r) => setTimeout(r, 600)); // simulate network latency
    const id = `Q-${Date.now().toString(36).toUpperCase()}`;
    try {
      const all = JSON.parse(localStorage.getItem(this.key) ?? '[]') as unknown[];
      all.push({ id, createdAt: new Date().toISOString(), ...request });
      localStorage.setItem(this.key, JSON.stringify(all));
    } catch {
      // localStorage can be blocked (private mode); the demo still succeeds.
    }
    console.info('[LocalQuoteService] offerteaanvraag opgeslagen', id, request);
    return { id };
  }
}

/** Ready for later: POST to a real API (Node/Express, .NET, ...). */
export class HttpQuoteService implements QuoteService {
  constructor(private readonly endpoint: string) {}

  async submit(request: QuoteRequest): Promise<{ id: string }> {
    const res = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
    if (!res.ok) throw new Error(`Server antwoordde met ${res.status}`);
    return (await res.json()) as { id: string };
  }
}

/** Single place to choose the implementation. Set VITE_QUOTE_ENDPOINT in .env to use the API. */
export function createQuoteService(): QuoteService {
  const endpoint = import.meta.env.VITE_QUOTE_ENDPOINT as string | undefined;
  return endpoint ? new HttpQuoteService(endpoint) : new LocalQuoteService();
}
