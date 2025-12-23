'use server'

import { searchDocuments } from '@/lib/db';

/**
 * Server Action to search documentation using text matching
 * @param query - The search query
 * @returns Array of similar documents with similarity scores
 */
export async function searchDocs(query: string) {
  try {
    if (!query || query.trim().length === 0) {
      return { success: false, error: 'Query is required' };
    }
    
    // Search for similar documents using text search
    const results = await searchDocuments(query, 5);
    
    return {
      success: true,
      results: results.map(doc => ({
        id: doc.id,
        title: doc.title,
        slug: doc.slug,
        category: doc.category,
        similarity: doc.similarity,
        excerpt: doc.content.substring(0, 200) + '...',
      })),
    };
  } catch (error) {
    console.error('Search docs error:', error);
    return {
      success: false,
      error: 'Failed to search documents',
    };
  }
}

/**
 * Server Action to get document suggestions based on category
 * @param category - The category to filter by
 * @returns Array of documents in the category
 */
export async function getDocsByCategory(category: string) {
  try {
    // This would typically query the database
    // For now, we'll return a placeholder
    return {
      success: true,
      message: `Fetching docs for category: ${category}`,
    };
  } catch (error) {
    console.error('Get docs by category error:', error);
    return {
      success: false,
      error: 'Failed to fetch documents',
    };
  }
}
