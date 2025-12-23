/**
 * Mock AI responses for DEMO MODE
 * No OpenAI API key required!
 */

export interface MockResponse {
  keywords: string[];
  response: string;
}

export const mockResponses: MockResponse[] = [
  {
    keywords: ['ssr', 'server-side rendering', 'server side'],
    response: `# Server-Side Rendering (SSR) in Next.js

Server-Side Rendering là một rendering strategy trong Next.js, nơi HTML được generate trên server cho mỗi request.

## Cách hoạt động:

1. **User request** → Server nhận request
2. **Server fetches data** → Lấy dữ liệu từ database/API
3. **React renders** → Server execute React components
4. **HTML generated** → Tạo fully-rendered HTML
5. **Send to client** → Browser nhận HTML hoàn chỉnh
6. **Hydration** → React "hydrates" để thêm interactivity

## Ưu điểm:

- ✅ **SEO tuyệt vời** - Crawlers nhìn thấy nội dung đầy đủ
- ✅ **Fast FCP** - User thấy content ngay lập tức
- ✅ **Fresh data** - Luôn có dữ liệu mới nhất

## Nhược điểm:

- ❌ **Slow TTFB** - Server phải fetch data và render
- ❌ **High server load** - Mỗi request tốn CPU

## Implementation (App Router):

\`\`\`tsx
// Server Component với no-store
export default async function Page() {
  const data = await fetch('https://api.example.com/data', {
    cache: 'no-store' // Force SSR
  })
  const result = await data.json()
  
  return <div>{result.message}</div>
}
\`\`\`

## Khi nào dùng SSR?

- E-commerce product pages
- User dashboards
- Real-time data
- Personalized content

Nếu content không thay đổi thường xuyên, hãy dùng SSG hoặc ISR thay vì SSR!`,
  },
  {
    keywords: ['ssg', 'static', 'static site generation'],
    response: `# Static Site Generation (SSG) in Next.js

SSG là rendering strategy mạnh nhất về performance - HTML được generate tại **build time**.

## Cách hoạt động:

1. **Build time** → \`next build\` chạy
2. **Fetch data** → Lấy tất cả data cần thiết
3. **Generate HTML** → Pre-render tất cả pages thành static files
4. **Deploy to CDN** → Upload lên CDN (Vercel, Cloudflare, etc.)
5. **User request** → CDN serve instant HTML

## Ưu điểm:

- ⚡ **Fastest TTFB & FCP** - Instant load
- 📈 **Highly scalable** - CDN distribution
- 💰 **Low cost** - Chỉ serve static files
- 🎯 **Perfect SEO** - Fully rendered HTML

## Nhược điểm:

- ❌ **Stale content** - Data có thể cũ
- ❌ **Rebuild required** - Phải build lại để update

## Implementation:

\`\`\`tsx
export default async function Page() {
  const data = await fetch('https://api.example.com/posts', {
    cache: 'force-cache' // Default - Static generation
  })
  const posts = await data.json()
  
  return (
    <div>
      {posts.map(post => (
        <article key={post.id}>{post.title}</article>
      ))}
    </div>
  )
}
\`\`\`

## Dynamic routes với SSG:

\`\`\`tsx
// Generate all static paths
export async function generateStaticParams() {
  const posts = await fetch('https://api.example.com/posts').then(r => r.json())
  
  return posts.map((post) => ({
    slug: post.slug,
  }))
}
\`\`\`

## Khi nào dùng SSG?

- ✅ Blogs & Documentation
- ✅ Marketing pages
- ✅ Landing pages
- ✅ Content ít thay đổi

SSG là lựa chọn tốt nhất cho performance!`,
  },
  {
    keywords: ['isr', 'incremental', 'revalidate'],
    response: `# Incremental Static Regeneration (ISR)

ISR là "best of both worlds" - kết hợp performance của SSG với freshness của SSR!

## Khái niệm:

ISR cho phép bạn **update static pages sau khi đã build** mà không cần rebuild toàn bộ site.

## Cách hoạt động (Stale-While-Revalidate):

1. **T=0s**: User request → Serve cached page (fast!)
2. **T=10s**: Another request → Still cached (trong revalidate window)
3. **T=65s**: Request sau revalidate period:
   - Serve cached page (stale)
   - Trigger background regeneration
   - Cache updated
4. **T=70s**: Next request → Serve fresh page!

## Implementation:

\`\`\`tsx
export default async function Page() {
  const data = await fetch('https://api.example.com/products', {
    next: { revalidate: 60 } // Revalidate every 60 seconds
  })
  const products = await data.json()
  
  return <ProductList products={products} />
}
\`\`\`

## On-Demand Revalidation:

\`\`\`tsx
// Trigger update từ webhook hoặc API route
import { revalidateTag } from 'next/cache'

// Tag data khi fetch
const data = await fetch('https://api.example.com/posts', {
  next: { tags: ['posts'] }
})

// Revalidate khi content thay đổi
revalidateTag('posts')
\`\`\`

## Ưu điểm:

- ⚡ Fast như SSG
- 🔄 Fresh data như SSR
- 📈 Scalable
- 💰 Cost-effective

## Khi nào dùng ISR?

- E-commerce product catalogs
- News websites
- Social media feeds
- Content cập nhật thường xuyên nhưng không real-time

ISR là lựa chọn hoàn hảo cho hầu hết các use cases!`,
  },
  {
    keywords: ['routing', 'route', 'dynamic route', 'slug'],
    response: `# File-Based Routing trong Next.js

Next.js sử dụng filesystem làm routing API - không cần config phức tạp!

## Cấu trúc cơ bản (App Router):

\`\`\`
app/
├── page.tsx              → / (home page)
├── about/
│   └── page.tsx         → /about
└── blog/
    ├── page.tsx         → /blog
    └── [slug]/
        └── page.tsx     → /blog/:slug
\`\`\`

## Dynamic Routes:

### Basic Dynamic Route:
\`\`\`tsx
// app/blog/[slug]/page.tsx
export default function BlogPost({ params }: { params: { slug: string } }) {
  return <h1>Post: {params.slug}</h1>
}
\`\`\`

Matches:
- \`/blog/hello-world\`
- \`/blog/nextjs-tutorial\`
- \`/blog/123\`

### Catch-All Routes:
\`\`\`tsx
// app/docs/[...slug]/page.tsx
export default function Docs({ params }: { params: { slug: string[] } }) {
  return <h1>Path: {params.slug.join('/')}</h1>
}
\`\`\`

Matches:
- \`/docs/getting-started\` → \`['getting-started']\`
- \`/docs/api/reference\` → \`['api', 'reference']\`

### Optional Catch-All:
\`\`\`tsx
// app/shop/[[...slug]]/page.tsx
\`\`\`

Matches:
- \`/shop\` → \`undefined\`
- \`/shop/category\` → \`['category']\`

## Navigation:

### Link Component:
\`\`\`tsx
import Link from 'next/link'

<Link href="/about">About</Link>
<Link href="/blog/my-post">Read Post</Link>
\`\`\`

### Programmatic:
\`\`\`tsx
'use client'
import { useRouter } from 'next/navigation'

const router = useRouter()
router.push('/dashboard')
\`\`\`

## Route Groups:

\`\`\`
app/
├── (marketing)/
│   └── about/page.tsx    → /about (không phải /(marketing)/about)
└── (shop)/
    └── products/page.tsx → /products
\`\`\`

Routing trong Next.js rất intuitive và powerful!`,
  },
  {
    keywords: ['data fetching', 'fetch', 'api', 'getstaticprops'],
    response: `# Data Fetching in Next.js

Next.js App Router thống nhất data fetching quanh extended \`fetch\` API.

## Server Components (Default):

\`\`\`tsx
// Async Server Component
export default async function Page() {
  const data = await fetch('https://api.example.com/data')
  const result = await data.json()
  
  return <div>{result.message}</div>
}
\`\`\`

## Fetch Options:

### 1. Static (SSG):
\`\`\`tsx
const data = await fetch('https://api.example.com/posts', {
  cache: 'force-cache' // Default
})
\`\`\`

### 2. Dynamic (SSR):
\`\`\`tsx
const data = await fetch('https://api.example.com/user', {
  cache: 'no-store' // Fetch on every request
})
\`\`\`

### 3. Revalidation (ISR):
\`\`\`tsx
const data = await fetch('https://api.example.com/posts', {
  next: { revalidate: 3600 } // 1 hour
})
\`\`\`

### 4. Tagged Caching:
\`\`\`tsx
const data = await fetch('https://api.example.com/posts', {
  next: { tags: ['posts'] }
})

// Revalidate on-demand:
import { revalidateTag } from 'next/cache'
revalidateTag('posts')
\`\`\`

## Database Queries:

\`\`\`tsx
import { sql } from '@vercel/postgres'

export default async function Users() {
  const { rows } = await sql\`SELECT * FROM users\`
  
  return (
    <ul>
      {rows.map(user => <li key={user.id}>{user.name}</li>)}
    </ul>
  )
}
\`\`\`

## Parallel Fetching:

\`\`\`tsx
export default async function Page() {
  const [posts, users] = await Promise.all([
    fetch('https://api.example.com/posts').then(r => r.json()),
    fetch('https://api.example.com/users').then(r => r.json()),
  ])
  
  return <div>...</div>
}
\`\`\`

## Client-Side Fetching:

\`\`\`tsx
'use client'
import { useState, useEffect } from 'react'

export default function ClientData() {
  const [data, setData] = useState(null)
  
  useEffect(() => {
    fetch('/api/data')
      .then(res => res.json())
      .then(setData)
  }, [])
  
  return <div>{data?.message}</div>
}
\`\`\`

## Server Actions:

\`\`\`tsx
'use server'
export async function createPost(formData: FormData) {
  const title = formData.get('title')
  // Save to database...
  return { success: true }
}
\`\`\`

Data fetching trong Next.js rất linh hoạt và powerful!`,
  },
  {
    keywords: ['csr', 'client-side', 'client side rendering'],
    response: `# Client-Side Rendering (CSR)

CSR là rendering strategy truyền thống của React apps (như Create React App).

## Cách hoạt động:

1. **Server sends** → Minimal HTML shell (\`<div id="root"></div>\`)
2. **Download JS** → Browser downloads JavaScript bundle
3. **Parse & Execute** → JavaScript executes
4. **Fetch Data** → Calls APIs to get data
5. **Render** → React renders UI
6. **Hydrate** → Page becomes interactive

## Characteristics:

- **Fast TTFB** - Server gửi HTML ngay
- **Slow FCP** - Phải đợi JS load & execute
- **Poor SEO** - Crawlers không thấy content
- **Good interactivity** - Rich user experience

## Implementation trong Next.js:

\`\`\`tsx
'use client' // Mark as Client Component

import { useState, useEffect } from 'react'

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    fetch('/api/dashboard')
      .then(res => res.json())
      .then(data => {
        setData(data)
        setLoading(false)
      })
  }, [])
  
  if (loading) return <div>Loading...</div>
  
  return <div>{data.message}</div>
}
\`\`\`

## Khi nào dùng CSR?

✅ **Nên dùng:**
- Admin dashboards
- Tools và applications
- Private pages (không cần SEO)
- Highly interactive UIs

❌ **Không nên dùng:**
- Marketing pages
- Blogs
- E-commerce product pages
- Content cần SEO

## So sánh với SSR:

| Feature | CSR | SSR |
|---------|-----|-----|
| TTFB | Fast ⚡ | Slow 🐢 |
| FCP | Slow 🐢 | Fast ⚡ |
| SEO | Poor ❌ | Excellent ✅ |
| Server Load | Low | High |

## Best Practice:

Trong Next.js, dùng **Server Components** by default, chỉ dùng Client Components khi:
- Cần useState, useEffect
- Cần event handlers (onClick, onChange)
- Cần browser APIs (window, localStorage)

Next.js giúp bạn kết hợp tốt nhất cả hai thế giới!`,
  },
  {
    keywords: ['hello', 'hi', 'xin chào', 'help', 'guide'],
    response: `# Xin chào! 👋

Tôi là AI Assistant của Next.js Knowledge Base. Tôi có thể giúp bạn về:

## 📚 Topics tôi có thể trả lời:

1. **Rendering Strategies**
   - SSR (Server-Side Rendering)
   - SSG (Static Site Generation)
   - ISR (Incremental Static Regeneration)
   - CSR (Client-Side Rendering)

2. **Routing**
   - File-based routing
   - Dynamic routes
   - Catch-all routes
   - Navigation

3. **Data Fetching**
   - Server Components
   - Fetch API options
   - Database queries
   - Server Actions

4. **API Routes**
   - Route Handlers
   - HTTP methods
   - Request/Response handling

## 💡 Câu hỏi mẫu:

- "What is SSR in Next.js?"
- "How to create dynamic routes?"
- "Explain ISR and when to use it"
- "What's the difference between SSG and SSR?"
- "How to fetch data in Next.js?"

Hãy hỏi tôi bất cứ điều gì về Next.js! 🚀`,
  },
];

/**
 * Get mock response based on user query
 * Simulates AI chat without needing OpenAI API
 */
export function getMockResponse(query: string): string {
  const queryLower = query.toLowerCase();
  
  // Find best matching response
  for (const mock of mockResponses) {
    if (mock.keywords.some(keyword => queryLower.includes(keyword))) {
      return mock.response;
    }
  }
  
  // Default response if no match
  return `# Về câu hỏi: "${query}"

Xin lỗi, tôi không tìm thấy thông tin cụ thể về topic này trong documentation.

## 💡 Gợi ý:

Hãy thử hỏi về các topics sau:

- **SSR** - Server-Side Rendering
- **SSG** - Static Site Generation  
- **ISR** - Incremental Static Regeneration
- **Routing** - File-based routing và dynamic routes
- **Data Fetching** - Cách fetch data trong Next.js

Hoặc browse [Documentation](/docs) để tìm hiểu thêm!

---

*🤖 Demo Mode: Đây là mock response (không dùng OpenAI API)*`;
}

/**
 * Simulate streaming effect for demo
 */
export async function* streamMockResponse(response: string): AsyncGenerator<string> {
  const words = response.split(' ');
  
  for (let i = 0; i < words.length; i++) {
    const chunk = words[i] + ' ';
    yield chunk;
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 30 + Math.random() * 20));
  }
}
