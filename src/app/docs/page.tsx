import Link from 'next/link'
import { docsData } from '@/data/docs'
import AskAIButton from '@/components/AskAIButton'

export const metadata = {
  title: 'Documentation - Next.js Knowledge Base',
  description: 'Browse all Next.js documentation and tutorials',
}

export default function DocsIndex() {
  // Group documents by category
  const categories = docsData.reduce((acc, doc) => {
    if (!acc[doc.category]) {
      acc[doc.category] = []
    }
    acc[doc.category].push(doc)
    return acc
  }, {} as Record<string, typeof docsData>)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Documentation</h1>
        <p className="text-xl text-gray-600">
          Comprehensive guides to help you master Next.js development
        </p>
      </div>

      {/* Categories */}
      <div className="space-y-12">
        {Object.entries(categories).map(([category, docs]) => (
          <div key={category}>
            <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-2 border-b-2 border-blue-600">
              {category}
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {docs.map((doc) => (
                <Link
                  key={doc.slug}
                  href={`/docs/${doc.slug}`}
                  className="card p-6 block hover:border-blue-600 transition-all"
                >
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {doc.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {doc.description}
                  </p>
                  <div className="text-blue-600 font-medium text-sm">
                    Read more →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Help Section */}
      <div className="mt-16 bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Can&apos;t find what you&apos;re looking for?
        </h2>
        <p className="text-gray-600 mb-6">
          Try asking our AI assistant for help. It can search through all documentation
          and provide personalized answers to your questions.
        </p>
        <AskAIButton text="Ask AI Assistant" />
      </div>
    </div>
  )
}
