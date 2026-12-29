import { COURSE_KNOWLEDGE_INDEX } from '../data/courseKnowledgeIndex.js';

// Index-only knowledge lookup. The extracted PDF fullText that used to
// back this (src/data/courseKnowledge.js, 234KB) was removed from the
// public bundle in the paywall leak fix; only slug/source/pages/outline
// metadata remains, so search matches document metadata, not bodies.
export function searchKnowledge(query, maxResults = 3) {
  if (!query || !Array.isArray(COURSE_KNOWLEDGE_INDEX)) return [];
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const scored = [];
  for (const doc of COURSE_KNOWLEDGE_INDEX) {
    const haystack = [doc.source, doc.slug, ...(doc.outline || [])].join(' ').toLowerCase();
    const count = words.reduce((acc, w) => acc + (haystack.includes(w) ? 1 : 0), 0);
    if (count > 0) scored.push({ source: doc.source, slug: doc.slug, chunk: '', count });
  }
  scored.sort((a, b) => b.count - a.count);
  return scored.slice(0, maxResults);
}

export function knowledgeSnippet(source, fallback = 'Source-backed content loaded from course documents.') {
  if (!Array.isArray(COURSE_KNOWLEDGE_INDEX)) return fallback;
  const doc = COURSE_KNOWLEDGE_INDEX.find((d) => d.source === source);
  if (!doc || !(doc.outline || []).length) return fallback;
  const first = doc.outline[0];
  return first.length > 220 ? first.slice(0, 220) + '...' : first;
}
