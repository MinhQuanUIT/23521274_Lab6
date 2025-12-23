import Link from 'next/link'
import AskAIButton from '@/components/AskAIButton'

export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-gray-900 mb-6">
          Welcome to Next.js Knowledge Base
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Learn Next.js with comprehensive documentation and AI-powered search. 
          Get instant answers to your questions using our intelligent chat assistant.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/docs" className="btn-primary">
            Browse Documentation
          </Link>
          <AskAIButton text="Ask AI" />
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="card p-6">
          <div className="text-blue-600 text-4xl mb-4">📚</div>
          <h3 className="text-xl font-semibold mb-2">Comprehensive Docs</h3>
          <p className="text-gray-600">
            Detailed guides covering all Next.js concepts from basics to advanced topics.
          </p>
        </div>

        <div className="card p-6">
          <div className="text-blue-600 text-4xl mb-4">🤖</div>
          <h3 className="text-xl font-semibold mb-2">AI-Powered Search</h3>
          <p className="text-gray-600">
            Get instant answers using RAG technology with vector similarity search.
          </p>
        </div>

        <div className="card p-6">
          <div className="text-blue-600 text-4xl mb-4">⚡</div>
          <h3 className="text-xl font-semibold mb-2">Optimized Performance</h3>
          <p className="text-gray-600">
            Built with Next.js 15, featuring SSG, ISR, and streaming responses.
          </p>
        </div>
      </div>

      {/* Quick Start */}
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        <h2 className="text-3xl font-bold mb-6">Quick Start</h2>
        <div className="space-y-4">
          <div className="flex items-start gap-4">
            <div className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
              1
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Explore Documentation</h3>
              <p className="text-gray-600">
                Start with our <Link href="/docs/getting-started" className="text-blue-600 hover:underline">Getting Started</Link> guide
                to learn Next.js fundamentals.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
              2
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Learn Core Concepts</h3>
              <p className="text-gray-600">
                Understand <Link href="/docs/rendering-strategies" className="text-blue-600 hover:underline">Rendering Strategies</Link>,
                <Link href="/docs/routing" className="text-blue-600 hover:underline"> Routing</Link>, and
                <Link href="/docs/data-fetching" className="text-blue-600 hover:underline"> Data Fetching</Link>.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="bg-blue-100 text-blue-600 w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
              3
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Ask the AI Assistant</h3>
              <p className="text-gray-600">
                Click the chat icon in the bottom right corner to ask questions about any Next.js topic.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Technologies */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-8">Built With Modern Technologies</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { name: 'Next.js 15', icon: '▲' },
            { name: 'React 19', icon: '⚛️' },
            { name: 'Vercel AI SDK', icon: '🤖' },
            { name: 'PostgreSQL', icon: '🐘' },
            { name: 'pgvector', icon: '🔍' },
            { name: 'Tailwind CSS', icon: '🎨' },
            { name: 'TypeScript', icon: '📘' },
            { name: 'Server Actions', icon: '⚡' },
          ].map((tech) => (
            <div key={tech.name} className="card p-4 text-center">
              <div className="text-3xl mb-2">{tech.icon}</div>
              <div className="font-medium text-sm">{tech.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
