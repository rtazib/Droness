import { mountLayout } from '../components/layout';
import { SERVICES, isServiceSlug } from '../data/services';
import { createQuoteService, validateQuote } from '../services/quote-service';
import type { FieldErrors, Frequency, OutputType, QuoteRequest, ServiceSlug, Usage } from '../types';
import { h, qs } from '../lib/dom';

mountLayout();

const form = qs<HTMLFormElement>('#quote-form');
const serviceSelect = qs<HTMLSelectElement>('#service');
const frequencyField = qs<HTMLElement>('#frequency-field');
const message = qs<HTMLTextAreaElement>('#message');
const messageCount = qs<HTMLElement>('#message-count');
const submitBtn = qs<HTMLButtonElement>('#submit');
const status = qs<HTMLElement>('#form-status');
const quoteService = createQuoteService();

// Fill the service dropdown from the same data as the Diensten page (one source of truth).
serviceSelect.append(...SERVICES.map((s) => h('option', { value: s.slug }, s.title)));

// Pre-select the service when coming from "Offerte voor ..." (?dienst=bouw).
const preset = new URLSearchParams(location.search).get('dienst');
if (preset && isServiceSlug(preset)) serviceSelect.value = preset;

// The frequency question only matters for construction follow-up.
function syncFrequency(): void {
  frequencyField.hidden = serviceSelect.value !== 'bouw';
}
serviceSelect.addEventListener('change', syncFrequency);
syncFrequency();

message.addEventListener('input', () => {
  messageCount.textContent = String(message.value.trim().length);
});

/** Read the form into a typed object. Strongly typed, so later this maps directly to an API DTO. */
function readForm(): QuoteRequest {
  const data = new FormData(form);
  const str = (key: string) => String(data.get(key) ?? '');
  const service = str('service');
  return {
    name: str('name'),
    email: str('email'),
    phone: str('phone'),
    company: str('company'),
    service: service as ServiceSlug,
    output: (str('output') || 'foto') as OutputType,
    usage: data.getAll('usage').map(String) as Usage[],
    location: str('location'),
    timing: str('timing'),
    frequency: service === 'bouw' ? ((str('frequency') || null) as Frequency | null) : null,
    budget: str('budget'),
    message: str('message'),
    consent: data.get('consent') === 'on',
  };
}

function showErrors(errors: FieldErrors): void {
  form.querySelectorAll<HTMLElement>('.field__error').forEach((el) => (el.textContent = ''));
  form.querySelectorAll('[aria-invalid]').forEach((el) => el.removeAttribute('aria-invalid'));

  for (const [field, msg] of Object.entries(errors)) {
    const errorEl = document.getElementById(`${field}-error`);
    if (errorEl) errorEl.textContent = msg ?? '';
    const input = document.getElementById(field);
    if (input) {
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', `${field}-error`);
    }
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const request = readForm();
  const errors = validateQuote(request);
  showErrors(errors);

  const firstError = Object.keys(errors)[0];
  if (firstError) {
    status.textContent = 'Controleer de gemarkeerde velden.';
    (document.getElementById(firstError) ?? document.getElementById(`${firstError}-error`))?.focus();
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Versturen…';
  status.textContent = '';
  try {
    const { id } = await quoteService.submit(request);
    form.hidden = true;
    qs('#success-id').textContent = id;
    const success = qs<HTMLElement>('#success');
    success.hidden = false;
    success.focus();
  } catch {
    status.textContent = 'Er ging iets mis bij het versturen. Probeer opnieuw of mail ons rechtstreeks.';
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Aanvraag versturen';
  }
});
