import fs from 'node:fs';
import { load as loadYaml } from 'js-yaml';

const landingPath = new URL('../../../data/landing.yaml', import.meta.url);

export type LandingData = {
  booking_url: string;
  hero: Record<string, unknown>;
  trust: string[];
  tracks: Record<string, unknown>;
  topics: { title: string; items: { title: string; desc: string }[] };
  packages: Record<string, unknown>;
  roadmap: { title: string; steps: { step: string; title: string; desc: string }[] };
  genomics_career: Record<string, unknown>;
  testimonials: { title: string; note: string; items: { quote: string; name: string }[] };
  faq: { title: string; items: { q: string; a: string }[] };
  booking: { title: string; body: string; cta: string };
};

export function getLanding(): LandingData {
  const raw = fs.readFileSync(landingPath, 'utf8');
  return loadYaml(raw) as LandingData;
}