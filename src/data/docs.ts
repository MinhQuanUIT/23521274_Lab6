export interface DocData {
  slug: string;
  title: string;
  content: string;
  category: string;
  description: string;
}

export const docsData: DocData[] = [
  {
    slug: 'getting-started',
    title: 'Getting Started with Next.js',
    category: 'Introduction',
    description: 'Learn the fundamentals of Next.js and set up your first application',
    content: `# Getting Started with Next.js

## What is Next.js?

Next.js is a comprehensive React framework that provides production infrastructure for building scalable web applications. Unlike traditional React applications, Next.js offers:

- **File-based routing** - No need for react-router configuration
- **Multiple rendering strategies** - SSR, SSG, ISR, and CSR
- **Built-in API routes** - Create serverless functions easily
- **Automatic code splitting** - Faster page loads
- **Image and font optimization** - Improved Core Web Vitals
- **SEO optimization** - Better search engine visibility

## Installation

Create a new Next.js application using the following command:

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

During installation, you'll be prompted with several configuration options:

- TypeScript: Recommended for type safety
- ESLint: Essential for code quality
- Tailwind CSS: Popular utility-first CSS framework
- App Router: Modern routing system (recommended)
- src/ directory: Better code organization

## Project Structure

After installation, your project structure will look like this:

\`\`\`
my-app/
├── src/
│   └── app/
│       ├── layout.tsx      # Root layout
│       ├── page.tsx        # Home page
│       └── globals.css     # Global styles
├── public/                 # Static assets
├── next.config.js          # Next.js configuration
├── package.json            # Dependencies
└── tsconfig.json           # TypeScript config
\`\`\`

## Running Your Application

Start the development server:

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser to see your application.

## First Steps

1. **Explore the App Router** - Navigate to \`src/app/page.tsx\` to edit your home page
2. **Create a new route** - Add a new folder in \`src/app/\` with a \`page.tsx\` file
3. **Add styling** - Use Tailwind CSS classes or import CSS modules
4. **Fetch data** - Use async Server Components to fetch data at build time

## Next Steps

- Learn about [Rendering Strategies](/docs/rendering-strategies)
- Understand [Routing](/docs/routing)
- Explore [Data Fetching](/docs/data-fetching)
`,
  },
  {
    slug: 'rendering-strategies',
    title: 'Rendering Strategies',
    category: 'Core Concepts',
    description: 'Understanding CSR, SSR, SSG, and ISR in Next.js',
    content: `# Rendering Strategies in Next.js

Next.js provides multiple rendering strategies, allowing you to optimize each page based on its specific requirements.

## Client-Side Rendering (CSR)

In CSR, the browser downloads a minimal HTML shell and JavaScript bundle, then renders content client-side.

### Characteristics

- **Fast TTFB** (Time to First Byte) - Server does minimal work
- **Slow FCP** (First Contentful Paint) - JavaScript must execute first
- **Poor SEO** - Content not visible to crawlers without JavaScript execution

### When to Use

- Dashboards and admin panels
- Private applications where SEO is not important
- Highly interactive applications

### Implementation

\`\`\`tsx
'use client'

import { useState, useEffect } from 'react'

export default function ClientPage() {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(setData)
  }, [])
  
  return <div>{data ? data.message : 'Loading...'}</div>
}
\`\`\`

## Server-Side Rendering (SSR)

SSR generates HTML on each request, ensuring fresh content and excellent SEO.

### Characteristics

- **Slower TTFB** - Server must fetch data and render
- **Fast FCP** - HTML content visible immediately
- **Excellent SEO** - Fully rendered HTML for crawlers
- **High server load** - Rendering happens on every request

### When to Use

- E-commerce product pages
- News articles
- Personalized content

### Implementation (App Router)

\`\`\`tsx
// Server Component (default)
export default async function ServerPage() {
  const res = await fetch('https://api.example.com/data', {
    cache: 'no-store' // Disable caching for SSR
  })
  const data = await res.json()
  
  return <div>{data.message}</div>
}
\`\`\`

## Static Site Generation (SSG)

SSG generates HTML at build time, serving pre-rendered pages from a CDN.

### Characteristics

- **Fastest TTFB and FCP** - Static files served instantly
- **Perfect SEO** - Fully rendered HTML
- **Highly scalable** - CDN distribution
- **Content can become stale** - Requires rebuild to update

### When to Use

- Blogs and documentation
- Marketing pages
- Content that doesn't change frequently

### Implementation

\`\`\`tsx
// Server Component with caching (default behavior)
export default async function StaticPage() {
  const res = await fetch('https://api.example.com/data', {
    cache: 'force-cache' // Cache indefinitely (default)
  })
  const data = await res.json()
  
  return <div>{data.message}</div>
}
\`\`\`

## Incremental Static Regeneration (ISR)

ISR combines the benefits of SSG with the ability to update content without rebuilding.

### How It Works

1. Serve cached static page immediately
2. Check if revalidation period has elapsed
3. If yes, trigger background regeneration
4. Update cache with new version
5. Subsequent requests receive fresh content

### Implementation

\`\`\`tsx
export default async function ISRPage() {
  const res = await fetch('https://api.example.com/data', {
    next: { revalidate: 60 } // Revalidate every 60 seconds
  })
  const data = await res.json()
  
  return <div>{data.message}</div>
}
\`\`\`

### On-Demand Revalidation

Trigger updates immediately when content changes:

\`\`\`tsx
import { revalidateTag } from 'next/cache'

// Tag data during fetch
const res = await fetch('https://api.example.com/posts', {
  next: { tags: ['posts'] }
})

// Revalidate from an API route or Server Action
revalidateTag('posts')
\`\`\`

## Comparison Table

| Strategy | TTFB | FCP | SEO | Scalability | Freshness |
|----------|------|-----|-----|-------------|-----------|
| CSR      | Fast | Slow | Poor | Good | Real-time |
| SSR      | Slow | Fast | Excellent | Moderate | Real-time |
| SSG      | Fastest | Fastest | Excellent | Excellent | Stale |
| ISR      | Fast | Fast | Excellent | Excellent | Fresh |

## Choosing the Right Strategy

- **CSR**: Interactive dashboards, tools
- **SSR**: User-specific pages, real-time data
- **SSG**: Blogs, documentation, landing pages
- **ISR**: E-commerce, news sites, frequently updated content
`,
  },
  {
    slug: 'routing',
    title: 'File-Based Routing',
    category: 'Core Concepts',
    description: 'Understanding Next.js routing system and navigation',
    content: `# File-Based Routing in Next.js

Next.js uses the filesystem as the routing API, eliminating the need for centralized route configuration.

## App Router Structure

The App Router (introduced in Next.js 13) uses a folder-based hierarchy:

\`\`\`
app/
├── page.tsx                    # / route
├── about/
│   └── page.tsx               # /about route
├── blog/
│   ├── page.tsx               # /blog route
│   └── [slug]/
│       └── page.tsx           # /blog/:slug dynamic route
└── dashboard/
    ├── layout.tsx             # Shared layout
    ├── page.tsx               # /dashboard route
    └── settings/
        └── page.tsx           # /dashboard/settings route
\`\`\`

## Special Files

- **page.tsx** - Makes a route publicly accessible
- **layout.tsx** - Shared UI for a route segment and its children
- **loading.tsx** - Loading UI shown while page loads
- **error.tsx** - Error boundary for the route
- **not-found.tsx** - 404 UI for the route

## Dynamic Routes

Use square brackets to create dynamic route segments:

### Basic Dynamic Route

\`\`\`tsx
// app/blog/[slug]/page.tsx
export default function BlogPost({ params }: { params: { slug: string } }) {
  return <h1>Post: {params.slug}</h1>
}
\`\`\`

This matches:
- \`/blog/hello-world\`
- \`/blog/nextjs-tutorial\`
- \`/blog/123\`

### Catch-All Routes

Capture all subsequent segments:

\`\`\`tsx
// app/docs/[...slug]/page.tsx
export default function Docs({ params }: { params: { slug: string[] } }) {
  return <h1>Path: {params.slug.join('/')}</h1>
}
\`\`\`

This matches:
- \`/docs/getting-started\` → \`slug: ['getting-started']\`
- \`/docs/api/reference\` → \`slug: ['api', 'reference']\`
- \`/docs/a/b/c/d\` → \`slug: ['a', 'b', 'c', 'd']\`

### Optional Catch-All Routes

Include the base route:

\`\`\`tsx
// app/shop/[[...slug]]/page.tsx
\`\`\`

This matches:
- \`/shop\` → \`slug: undefined\`
- \`/shop/clothing\` → \`slug: ['clothing']\`
- \`/shop/clothing/shirts\` → \`slug: ['clothing', 'shirts']\`

## Route Groups

Organize routes without affecting URLs:

\`\`\`
app/
├── (marketing)/
│   ├── about/page.tsx         # /about (not /(marketing)/about)
│   └── contact/page.tsx       # /contact
└── (shop)/
    ├── products/page.tsx      # /products
    └── cart/page.tsx          # /cart
\`\`\`

## Parallel Routes

Render multiple pages in the same layout:

\`\`\`
app/
├── @team/page.tsx
├── @analytics/page.tsx
└── layout.tsx
\`\`\`

\`\`\`tsx
// layout.tsx
export default function Layout({
  children,
  team,
  analytics,
}: {
  children: React.ReactNode
  team: React.ReactNode
  analytics: React.ReactNode
}) {
  return (
    <>
      {children}
      {team}
      {analytics}
    </>
  )
}
\`\`\`

## Navigation

### Link Component

The primary method for client-side navigation:

\`\`\`tsx
import Link from 'next/link'

export default function Nav() {
  return (
    <nav>
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/blog/hello-world">Blog Post</Link>
    </nav>
  )
}
\`\`\`

**Features:**
- Automatic prefetching in production
- Client-side navigation (no page reload)
- Preserves scroll position
- Optimized for Core Web Vitals

### Programmatic Navigation

Use the \`useRouter\` hook from \`next/navigation\`:

\`\`\`tsx
'use client'

import { useRouter } from 'next/navigation'

export default function Form() {
  const router = useRouter()
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Process form...
    router.push('/success')
  }
  
  return <form onSubmit={handleSubmit}>...</form>
}
\`\`\`

**Available methods:**
- \`router.push(href)\` - Navigate to a new route
- \`router.replace(href)\` - Navigate without adding to history
- \`router.refresh()\` - Refresh the current route
- \`router.back()\` - Navigate back in history
- \`router.forward()\` - Navigate forward in history

### Accessing URL Parameters

\`\`\`tsx
'use client'

import { usePathname, useSearchParams } from 'next/navigation'

export default function Page() {
  const pathname = usePathname() // e.g., '/blog/post-1'
  const searchParams = useSearchParams() // e.g., ?sort=asc
  
  const sort = searchParams.get('sort') // 'asc'
  
  return <div>Current path: {pathname}</div>
}
\`\`\`

## Layouts

Layouts wrap multiple pages and preserve state during navigation:

\`\`\`tsx
// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex">
      <nav className="w-64">
        {/* Sidebar navigation */}
      </nav>
      <main className="flex-1">{children}</main>
    </div>
  )
}
\`\`\`

**Key features:**
- Layouts persist during navigation (no re-render)
- Can be nested
- Can fetch data (Server Component)
- Share state via React Context (Client Component)

## Static Generation for Dynamic Routes

Pre-generate pages at build time:

\`\`\`tsx
// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await fetch('https://api.example.com/posts').then(res => res.json())
  
  return posts.map((post: any) => ({
    slug: post.slug,
  }))
}

export default function BlogPost({ params }: { params: { slug: string } }) {
  return <h1>Post: {params.slug}</h1>
}
\`\`\`

This pre-renders all blog posts at build time for optimal performance.
`,
  },
  {
    slug: 'data-fetching',
    title: 'Data Fetching',
    category: 'Core Concepts',
    description: 'Learn how to fetch data in Next.js using Server Components and API routes',
    content: `# Data Fetching in Next.js

Next.js provides multiple approaches to data fetching, optimized for different use cases.

## Server Components (Default)

The App Router uses Server Components by default, allowing direct data fetching:

\`\`\`tsx
export default async function Page() {
  const res = await fetch('https://api.example.com/data')
  const data = await res.json()
  
  return <div>{data.message}</div>
}
\`\`\`

**Benefits:**
- Direct database access (no API route needed)
- Access to server-only secrets
- Reduced client JavaScript bundle
- Automatic request deduplication

## Fetch API Options

Next.js extends the native \`fetch\` API with caching options:

### Static Data (SSG)

\`\`\`tsx
const res = await fetch('https://api.example.com/posts', {
  cache: 'force-cache' // Default behavior
})
\`\`\`

### Dynamic Data (SSR)

\`\`\`tsx
const res = await fetch('https://api.example.com/user', {
  cache: 'no-store' // Fetch on every request
})
\`\`\`

### Revalidation (ISR)

\`\`\`tsx
const res = await fetch('https://api.example.com/posts', {
  next: { revalidate: 3600 } // Revalidate every hour
})
\`\`\`

### Tagged Caching

\`\`\`tsx
const res = await fetch('https://api.example.com/posts', {
  next: { tags: ['posts'] }
})

// Later, revalidate on demand:
import { revalidateTag } from 'next/cache'
revalidateTag('posts')
\`\`\`

## Database Queries

Directly query databases in Server Components:

\`\`\`tsx
import { sql } from '@vercel/postgres'

export default async function Users() {
  const { rows } = await sql\`SELECT * FROM users\`
  
  return (
    <ul>
      {rows.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  )
}
\`\`\`

## Parallel Data Fetching

Fetch multiple data sources in parallel:

\`\`\`tsx
export default async function Page() {
  // These fetch in parallel
  const [postsData, usersData] = await Promise.all([
    fetch('https://api.example.com/posts').then(res => res.json()),
    fetch('https://api.example.com/users').then(res => res.json()),
  ])
  
  return (
    <div>
      <Posts data={postsData} />
      <Users data={usersData} />
    </div>
  )
}
\`\`\`

## Sequential Data Fetching

When one fetch depends on another:

\`\`\`tsx
export default async function Page({ params }: { params: { id: string } }) {
  const user = await fetch(\`https://api.example.com/users/\${params.id}\`)
    .then(res => res.json())
  
  // This fetch waits for user data
  const posts = await fetch(\`https://api.example.com/users/\${user.id}/posts\`)
    .then(res => res.json())
  
  return <UserProfile user={user} posts={posts} />
}
\`\`\`

## Client-Side Data Fetching

For interactive features, use Client Components:

\`\`\`tsx
'use client'

import { useState, useEffect } from 'react'

export default function ClientData() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
  }, [])
  
  if (loading) return <div>Loading...</div>
  
  return <div>{data?.message}</div>
}
\`\`\`

## Server Actions

Server Actions allow you to call server functions from Client Components:

\`\`\`tsx
// app/actions.ts
'use server'

export async function createPost(formData: FormData) {
  const title = formData.get('title')
  const content = formData.get('content')
  
  await sql\`
    INSERT INTO posts (title, content)
    VALUES (\${title}, \${content})
  \`
  
  return { success: true }
}
\`\`\`

\`\`\`tsx
// app/create-post/page.tsx
'use client'

import { createPost } from '../actions'

export default function CreatePost() {
  return (
    <form action={createPost}>
      <input name="title" placeholder="Title" />
      <textarea name="content" placeholder="Content" />
      <button type="submit">Create Post</button>
    </form>
  )
}
\`\`\`

## Loading States

Show loading UI while data fetches:

\`\`\`tsx
// app/blog/loading.tsx
export default function Loading() {
  return <div>Loading blog posts...</div>
}
\`\`\`

This automatically wraps the page in a React Suspense boundary.

## Error Handling

Handle errors gracefully:

\`\`\`tsx
// app/blog/error.tsx
'use client'

export default function Error({
  error,
  reset,
}: {
  error: Error
  reset: () => void
}) {
  return (
    <div>
      <h2>Something went wrong!</h2>
      <p>{error.message}</p>
      <button onClick={reset}>Try again</button>
    </div>
  )
}
\`\`\`

## Best Practices

1. **Use Server Components by default** - Fetch data server-side when possible
2. **Parallel over sequential** - Fetch independent data in parallel
3. **Deduplicate requests** - Next.js automatically deduplicates identical fetch requests
4. **Use appropriate caching** - Choose the right strategy for your data freshness needs
5. **Handle loading and error states** - Provide good UX during data fetching

## Caching Strategy Decision Tree

\`\`\`
Does data change frequently?
├─ No → Use force-cache (SSG)
└─ Yes
   ├─ Needs to be real-time? → Use no-store (SSR)
   └─ Can be slightly stale? → Use revalidate (ISR)
\`\`\`
`,
  },
  {
    slug: 'api-routes',
    title: 'API Routes and Route Handlers',
    category: 'Backend',
    description: 'Create RESTful APIs and serverless functions in Next.js',
    content: `# API Routes and Route Handlers

Next.js allows you to build full-stack applications by creating API endpoints alongside your frontend code.

## Route Handlers (App Router)

Route Handlers are defined in \`route.ts\` files within the \`app\` directory:

\`\`\`
app/
└── api/
    ├── users/
    │   └── route.ts        # /api/users
    └── posts/
        ├── route.ts        # /api/posts
        └── [id]/
            └── route.ts    # /api/posts/:id
\`\`\`

### Basic Example

\`\`\`tsx
// app/api/users/route.ts
import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  const users = [
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
  ]
  
  return NextResponse.json({ users })
}

export async function POST(request: NextRequest) {
  const body = await request.json()
  
  // Validate and save to database
  const newUser = {
    id: Date.now(),
    name: body.name,
  }
  
  return NextResponse.json({ user: newUser }, { status: 201 })
}
\`\`\`

### HTTP Methods

Support all standard HTTP methods:

\`\`\`tsx
export async function GET(request: NextRequest) { /* ... */ }
export async function POST(request: NextRequest) { /* ... */ }
export async function PUT(request: NextRequest) { /* ... */ }
export async function PATCH(request: NextRequest) { /* ... */ }
export async function DELETE(request: NextRequest) { /* ... */ }
export async function HEAD(request: NextRequest) { /* ... */ }
export async function OPTIONS(request: NextRequest) { /* ... */ }
\`\`\`

### Dynamic Routes

Access route parameters:

\`\`\`tsx
// app/api/posts/[id]/route.ts
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const post = await db.posts.findById(params.id)
  
  if (!post) {
    return NextResponse.json(
      { error: 'Post not found' },
      { status: 404 }
    )
  }
  
  return NextResponse.json({ post })
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  await db.posts.delete(params.id)
  
  return NextResponse.json({ success: true })
}
\`\`\`

### Request Data

Access request data:

\`\`\`tsx
export async function POST(request: NextRequest) {
  // JSON body
  const body = await request.json()
  
  // Query parameters
  const searchParams = request.nextUrl.searchParams
  const query = searchParams.get('query')
  
  // Headers
  const authorization = request.headers.get('authorization')
  
  // Cookies
  const token = request.cookies.get('token')
  
  return NextResponse.json({ received: true })
}
\`\`\`

### Response Options

Customize responses:

\`\`\`tsx
export async function GET() {
  // JSON response
  return NextResponse.json({ message: 'Success' })
  
  // Custom status
  return NextResponse.json({ error: 'Not Found' }, { status: 404 })
  
  // Custom headers
  return NextResponse.json(
    { data: 'value' },
    {
      headers: {
        'Cache-Control': 'max-age=3600',
        'X-Custom-Header': 'value',
      },
    }
  )
  
  // Set cookies
  const response = NextResponse.json({ success: true })
  response.cookies.set('token', 'abc123', {
    httpOnly: true,
    secure: true,
    maxAge: 3600,
  })
  return response
  
  // Redirect
  return NextResponse.redirect(new URL('/home', request.url))
}
\`\`\`

## Database Integration

Integrate with databases directly:

\`\`\`tsx
// app/api/posts/route.ts
import { sql } from '@vercel/postgres'

export async function GET() {
  const { rows } = await sql\`
    SELECT id, title, content, created_at
    FROM posts
    ORDER BY created_at DESC
    LIMIT 10
  \`
  
  return NextResponse.json({ posts: rows })
}

export async function POST(request: NextRequest) {
  const { title, content } = await request.json()
  
  const { rows } = await sql\`
    INSERT INTO posts (title, content)
    VALUES (\${title}, \${content})
    RETURNING *
  \`
  
  return NextResponse.json({ post: rows[0] }, { status: 201 })
}
\`\`\`

## Authentication

Implement authentication middleware:

\`\`\`tsx
// lib/auth.ts
import { NextRequest } from 'next/server'

export function verifyToken(request: NextRequest): string | null {
  const token = request.headers.get('authorization')?.replace('Bearer ', '')
  
  if (!token) return null
  
  try {
    // Verify JWT token
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    return payload.userId
  } catch {
    return null
  }
}
\`\`\`

\`\`\`tsx
// app/api/protected/route.ts
import { verifyToken } from '@/lib/auth'

export async function GET(request: NextRequest) {
  const userId = verifyToken(request)
  
  if (!userId) {
    return NextResponse.json(
      { error: 'Unauthorized' },
      { status: 401 }
    )
  }
  
  // Fetch user-specific data
  const userData = await db.users.find(userId)
  
  return NextResponse.json({ user: userData })
}
\`\`\`

## Error Handling

Handle errors gracefully:

\`\`\`tsx
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validation
    if (!body.email || !body.password) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }
    
    // Process request
    const result = await processData(body)
    
    return NextResponse.json({ result })
  } catch (error) {
    console.error('API Error:', error)
    
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
\`\`\`

## CORS Configuration

Enable CORS for external API access:

\`\`\`tsx
export async function GET(request: NextRequest) {
  const data = { message: 'Hello from API' }
  
  return NextResponse.json(data, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  })
}
\`\`\`

## Caching

Control API response caching:

\`\`\`tsx
// Static response (cached)
export async function GET() {
  const data = await fetch('https://api.example.com/data', {
    cache: 'force-cache'
  }).then(res => res.json())
  
  return NextResponse.json(data)
}

// Dynamic response (not cached)
export async function GET() {
  const data = await fetch('https://api.example.com/data', {
    cache: 'no-store'
  }).then(res => res.json())
  
  return NextResponse.json(data)
}

// Revalidate periodically
export async function GET() {
  const data = await fetch('https://api.example.com/data', {
    next: { revalidate: 60 }
  }).then(res => res.json())
  
  return NextResponse.json(data)
}
\`\`\`

## Streaming Responses

Stream large responses:

\`\`\`tsx
export async function GET() {
  const stream = new ReadableStream({
    async start(controller) {
      for (let i = 0; i < 10; i++) {
        await new Promise(resolve => setTimeout(resolve, 1000))
        controller.enqueue(\`data: \${i}\\n\\n\`)
      }
      controller.close()
    },
  })
  
  return new NextResponse(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  })
}
\`\`\`

## Best Practices

1. **Use proper HTTP methods** - GET for reading, POST for creating, etc.
2. **Return appropriate status codes** - 200, 201, 400, 404, 500, etc.
3. **Validate input** - Always validate and sanitize user input
4. **Handle errors** - Use try-catch and return meaningful error messages
5. **Implement authentication** - Protect sensitive endpoints
6. **Use TypeScript** - Type-safe request/response handling
7. **Rate limiting** - Prevent abuse with rate limiting middleware
8. **Cache when possible** - Use appropriate caching strategies
`,
  },
];
