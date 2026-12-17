export function isGoogleFormConfigured(embedUrl: string, formUrl: string): boolean {
  const candidate = embedUrl || formUrl;
  if (!candidate || !candidate.trim()) return false;
  if (candidate.includes('FORM_ID') || candidate.includes('YOUR_ID')) return false;
  return candidate.includes('docs.google.com/forms');
}