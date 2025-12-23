import { docsData } from '../src/data/docs'

/**
 * ⚠️ DEMO MODE - Seed script not needed
 * 
 * In DEMO MODE, we use in-memory data from docsData.
 * This script was for PostgreSQL + OpenAI embeddings setup.
 * 
 * To enable real embeddings:
 * 1. Set up PostgreSQL with pgvector extension
 * 2. Add POSTGRES_URL to .env.local
 * 3. Add real OPENAI_API_KEY to .env.local
 * 4. Restore the original embeddings generation code
 * 
 * For now, run this to verify docs data is loaded:
 */

async function checkDemoData() {
  console.log('════════════════════════════════════════')
  console.log('📊 DEMO MODE - Documentation Summary')
  console.log('════════════════════════════════════════')
  console.log(`Total documents: ${docsData.length}`)
  console.log('')
  
  docsData.forEach((doc, index) => {
    console.log(`${index + 1}. ${doc.title}`)
    console.log(`   Category: ${doc.category}`)
    console.log(`   Slug: ${doc.slug}`)
    console.log(`   Content: ${doc.content.length} characters`)
    console.log('')
  })
  
  console.log('════════════════════════════════════════')
  console.log('✅ All documentation loaded successfully!')
  console.log('⚠️  Using in-memory search (no embeddings)')
  console.log('════════════════════════════════════════')
}

checkDemoData()
  .then(() => {
    console.log('\n✨ Check complete!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('\n💥 Error:', error)
    process.exit(1)
  })
