// Shared domain types. These map 1-to-1 to React props / Angular interfaces later.

export type ServiceSlug = 'vastgoed' | 'bouw' | 'architectuur';

export interface Service {
  slug: ServiceSlug;
  index: string; // "01", "02" ... shown as mono label
  title: string;
  tagline: string;
  forWho: string[];
  deliverables: string[];
  /** Path to an .mp4 in /public/videos. null = video not recorded yet. */
  video: string | null;
  poster: string;
}

export type PortfolioCategory = ServiceSlug;

export interface PortfolioItem {
  id: string;
  src: string;
  title: string;
  location: string;
  category: PortfolioCategory;
  featured: boolean; // shown in the strip on the homepage
}

export type Usage = 'website' | 'social' | 'verkoop' | 'presentatie' | 'documentatie' | 'anders';
export type OutputType = 'foto' | 'video' | 'beide';
export type Frequency = 'eenmalig' | 'wekelijks' | 'maandelijks' | 'per-fase';

export interface QuoteRequest {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: ServiceSlug;
  output: OutputType;
  usage: Usage[];
  location: string;
  timing: string;
  frequency: Frequency | null; // only relevant for 'bouw'
  budget: string;
  message: string;
  consent: boolean;
}

export type FieldErrors = Partial<Record<keyof QuoteRequest, string>>;
