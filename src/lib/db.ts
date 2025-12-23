import { docsData } from '@/data/docs';

/**
 * Document interface representing a documentation entry
 */
export interface Document {
  id: number;
  title: string;
  content: string;
  slug: string;
  category?: string;
  similarity?: number;
  created_at?: Date;
  updated_at?: Date;
}

/**
 * Simple text-based search for documents (replaces vector similarity)
 * @param query - The search query text
 * @param limit - Maximum number of results to return
 * @returns Array of similar documents with similarity scores
 */
export async function searchDocuments(
  query: string,
  limit: number = 3
): Promise<Document[]> {
  try {
    const queryLower = query.toLowerCase();
    const words = queryLower.split(/\s+/).filter(w => w.length > 2);
    
    // Score each document based on keyword matches
    const scoredDocs = docsData.map((doc, index) => {
      const titleLower = doc.title.toLowerCase();
      const contentLower = doc.content.toLowerCase();
      const categoryLower = (doc.category || '').toLowerCase();
      
      let score = 0;
      
      // Higher weight for title matches
      words.forEach(word => {
        if (titleLower.includes(word)) score += 10;
        if (categoryLower.includes(word)) score += 5;
        
        // Count content matches
        const contentMatches = (contentLower.match(new RegExp(word, 'g')) || []).length;
        score += contentMatches;
      });
      
      // Exact phrase match bonus
      if (titleLower.includes(queryLower)) score += 20;
      if (contentLower.includes(queryLower)) score += 10;
      
      return {
        id: index + 1,
        title: doc.title,
        content: doc.content,
        slug: doc.slug,
        category: doc.category,
        similarity: Math.min(score / 100, 1), // Normalize to 0-1
        created_at: new Date(),
        updated_at: new Date(),
      };
    });
    
    // Sort by score and return top results
    return scoredDocs
      .filter(doc => doc.similarity > 0)
      .sort((a, b) => (b.similarity || 0) - (a.similarity || 0))
      .slice(0, limit);
  } catch (error) {
    console.error('Error searching documents:', error);
    throw new Error('Failed to search documents');
  }
}

/**
 * Get all documents (in-memory)
 * @returns Array of all documents
 */
export async function getAllDocuments(): Promise<Document[]> {
  return docsData.map((doc, index) => ({
    id: index + 1,
    title: doc.title,
    content: doc.content,
    slug: doc.slug,
    category: doc.category,
    created_at: new Date(),
    updated_at: new Date(),
  }));
}

/**
 * Get a document by its slug
 * @param slug - The document slug
 * @returns Document or null if not found
 */
export async function getDocumentBySlug(slug: string): Promise<Document | null> {
  const doc = docsData.find(d => d.slug === slug);
  if (!doc) return null;
  
  const index = docsData.indexOf(doc);
  return {
    id: index + 1,
    title: doc.title,
    content: doc.content,
    slug: doc.slug,
    category: doc.category,
    created_at: new Date(),
    updated_at: new Date(),
  };
}
