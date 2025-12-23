import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { docsData } from '@/data/docs'

// Generate static params for all documentation pages
export async function generateStaticParams() {
  return docsData.map((doc) => ({
    slug: doc.slug,
  }))
}

// Generate metadata for each page
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doc = docsData.find((d) => d.slug === slug)
  
  if (!doc) {
    return {
      title: 'Page Not Found',
    }
  }
  
  return {
    title: `${doc.title} - Next.js Knowledge Base`,
    description: doc.description,
    keywords: ['Next.js', doc.category, doc.title],
  }
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const doc = docsData.find((d) => d.slug === slug)
  
  if (!doc) {
    notFound()
  }
  
  // Find related documents (same category)
  const relatedDocs = docsData
    .filter((d) => d.category === doc.category && d.slug !== doc.slug)
    .slice(0, 3)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar Navigation */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24">
            <Link 
              href="/docs"
              className="text-blue-600 hover:underline mb-6 block"
            >
              ← Back to all docs
            </Link>
            
            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <h3 className="font-semibold text-gray-900 mb-3">In this category</h3>
              <nav className="space-y-2">
                {docsData
                  .filter((d) => d.category === doc.category)
                  .map((d) => (
                    <Link
                      key={d.slug}
                      href={`/docs/${d.slug}`}
                      className={`block px-3 py-2 rounded text-sm transition ${
                        d.slug === doc.slug
                          ? 'bg-blue-100 text-blue-600 font-medium'
                          : 'text-gray-600 hover:bg-gray-100'
                      }`}
                    >
                      {d.title}
                    </Link>
                  ))}
              </nav>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <article className="lg:col-span-3">
          <div className="bg-white rounded-lg border border-gray-200 p-8 lg:p-12">
            {/* Header */}
            <div className="mb-8">
              <div className="text-sm text-blue-600 font-medium mb-2">
                {doc.category}
              </div>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {doc.title}
              </h1>
              <p className="text-xl text-gray-600">
                {doc.description}
              </p>
            </div>

            {/* Markdown Content */}
            <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-a:text-blue-600 prose-code:text-pink-600 prose-pre:bg-gray-900 prose-pre:text-gray-100">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {doc.content}
              </ReactMarkdown>
            </div>

            {/* Related Articles */}
            {relatedDocs.length > 0 && (
              <div className="mt-12 pt-8 border-t border-gray-200">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Related Articles
                </h2>
                <div className="grid md:grid-cols-3 gap-4">
                  {relatedDocs.map((relatedDoc) => (
                    <Link
                      key={relatedDoc.slug}
                      href={`/docs/${relatedDoc.slug}`}
                      className="card p-4 block hover:border-blue-600 transition"
                    >
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {relatedDoc.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {relatedDoc.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
    </div>
  )
}
