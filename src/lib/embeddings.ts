/**
 * LITE VERSION: No embeddings needed
 * Using simple text search instead of vector similarity
 */

/**
 * Prepare text for search by cleaning and truncating
 * @param text - Raw text content
 * @returns Cleaned text suitable for search
 */
export function prepareTextForSearch(text: string): string {
  // Remove excessive whitespace
  let cleaned = text.replace(/\s+/g, ' ').trim();
  
  // Remove markdown code blocks for cleaner search
  cleaned = cleaned.replace(/```[\s\S]*?```/g, '');
  
  // Limit length
  const maxLength = 32000;
  if (cleaned.length > maxLength) {
    cleaned = cleaned.substring(0, maxLength);
  }
  
  return cleaned;
}

/**
 * Extract keywords from text for better search
 * @param text - Input text
 * @returns Array of keywords
 */
export function extractKeywords(text: string): string[] {
  // Remove common words and extract meaningful terms
  const commonWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for']);
  
  return text
    .toLowerCase()
    .split(/\W+/)
    .filter(word => word.length > 2 && !commonWords.has(word))
    .slice(0, 20); // Top 20 keywords
}
