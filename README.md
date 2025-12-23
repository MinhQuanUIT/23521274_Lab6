# AI-Powered Knowledge Base 🚀 (LITE VERSION - DEMO MODE)

A modern documentation site built with **Next.js 15**, featuring AI-powered search.

> **⚡ DEMO MODE**: Chạy ngay KHÔNG CẦN OpenAI API key! Dùng mock AI responses.

## 🚀 Features

- **📚 Static Documentation** - Pre-rendered documentation pages using SSG for optimal SEO
- **🤖 AI Chat Assistant** - Smart mock responses (DEMO) hoặc GPT-4 (với API key)
- **🔍 Smart Text Search** - Find relevant documentation using keyword matching
- **⚡ Streaming Responses** - Real-time AI responses with letter-by-letter streaming
- **🛡️ Rate Limiting** - Middleware-based API protection
- **🎨 Modern UI** - Built with Tailwind CSS and responsive design
- **📊 Server Actions** - React 19 Server Actions for seamless data mutations
- **💨 Zero Setup** - No database, no API key needed!

## 🏗️ Tech Stack

- **Framework:** Next.js 15 (App Router)
- **UI Library:** React 19
- **Styling:** Tailwind CSS
- **AI:** Mock responses (DEMO) hoặc Vercel AI SDK + OpenAI GPT-4
- **Data:** In-memory (no database needed!)
- **Language:** TypeScript
- **Deployment:** Vercel (recommended)

## 📋 Prerequisites

**KHÔNG CẦN GÌ CẢ!** Chỉ cần:

- ✅ Node.js 18+ installed
- ✅ Đó là tất cả! 🎉

*(Optional: OpenAI API key nếu muốn dùng GPT-4 thật)*

## ⚡ Quick Start (2 Steps!)

### 1. Install dependencies

```bash
npm install
```

### 2. Run the app!

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) - Done! 🎉

**Chú ý:** App sẽ chạy ở **DEMO MODE** với mock AI responses.

---

## 🔧 Optional: Enable Real GPT-4

Nếu muốn dùng OpenAI GPT-4 thật thay vì mock responses:

1. Get API key: https://platform.openai.com/api-keys
2. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
3. Edit `.env.local`:
   ```env
   OPENAI_API_KEY=sk-your-real-api-key-here
   ```
4. Restart server: `npm run dev`

**But you don't need this to run the project!**

## 📁 Project Structure

```
ai-knowledge-base/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx           # Root layout
│   │   ├── page.tsx             # Home page
│   │   ├── globals.css          # Global styles
│   │   ├── actions.ts           # Server Actions
│   │   ├── docs/                # Documentation routes
│   │   │   ├── page.tsx         # Docs index (SSG)
│   │   │   ├── [slug]/          # Dynamic doc pages
│   │   │   │   └── page.tsx     # Individual doc (SSG)
│   │   │   └── loading.tsx      # Loading UI
│   │   └── api/                 # API routes
│   │       └── chat/
│   │           └── route.ts     # AI chat endpoint
│   ├── components/              # React components
│   │   └── ChatWidget.tsx       # AI chat widget
│   ├── lib/                     # Utilities
│   │   ├── db.ts               # Database functions
│   │   └── embeddings.ts       # Embedding utilities
│   ├── data/                    # Static data
│   │   └── docs.ts             # Documentation content
│   └── middleware.ts            # Edge middleware
├── scripts/
│   └── seed-embeddings.ts       # Database seeding script
├── database/
│   └── schema.sql               # PostgreSQL schema
├── public/                      # Static assets
├── next.config.js               # Next.js configuration
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies
```

## 🎯 How It Works

### 1. Static Site Generation (SSG)

Documentation pages are pre-rendered at build time:
- Generates static HTML for all docs
- Deployed to CDN for instant delivery
- Perfect SEO and Core Web Vitals

### 2. Smart Text Search

When a user asks a question:
1. User's question is analyzed for keywords
2. Documentation is searched using text matching
3. Top 3 most relevant docs are retrieved
4. Relevance score calculated based on matches

### 3. RAG (Retrieval-Augmented Generation)

The AI chat system:
1. Retrieves relevant context from text search
2. Sends context + user question to GPT-4
3. Streams the response back to the client in real-time
4. User sees answer letter-by-letter

### 4. Rate Limiting

Middleware protects the API:
- Tracks requests per IP address
- Limits to 10 requests per minute
- Returns 429 status when exceeded

## 🔑 Key Files Explained

### `src/lib/db.ts`
In-memory data store with smart text search (replaces PostgreSQL).

### `src/lib/embeddings.ts`
Simple text processing utilities (replaces vector embeddings).

### `src/app/api/chat/route.ts`
API route that handles AI chat requests with streaming responses.

### `src/components/ChatWidget.tsx`
Client component for the floating chat interface.

### `src/middleware.ts`
Edge middleware for rate limiting API requests.

### `src/data/docs.ts`
All documentation content stored as TypeScript data.

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub

2. Import project in Vercel:
   ```bash
   npm install -g vercel
   vercel
   ```

3. Add environment variables in Vercel dashboard:
   - `OPENAI_API_KEY`
   - `POSTGRES_URL`

4. Deploy:
   ```bash
   vercel --prod
   ```

### Deploy to Other Platforms

This is a standard Next.js application and can be deployed to:
- AWS (with Amplify or EC2)
- Google Cloud
- Azure
- Any platform supporting Node.js

## 📝 Adding New Documentation

1. Add new entry to `src/data/docs.ts`:

```typescript
{
  slug: 'new-topic',
  title: 'New Topic',
  category: 'Category Name',
  description: 'Brief description',
  content: `# Markdown content here`,
}
```

2. Restart dev server:

```bash
npm run dev
```

**That's it!** No database seeding needed. Changes are instant!

## 🧪 Testing

Test the AI chat locally:

1. Start dev server: `npm run dev`
2. Click the chat icon in the bottom right
3. Ask a question like: "What is SSR in Next.js?"
4. Verify you get a streamed response with relevant context

## 🔍 Troubleshooting

### OpenAI API Error

- Verify your `OPENAI_API_KEY` is valid
- Check API usage limits at https://platform.openai.com/usage
- Ensure sufficient credits in your account

### Build Errors

- Clear Next.js cache: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npm run build`

### Chat Not Working

- Make sure `.env.local` file exists with valid `OPENAI_API_KEY`
- Check browser console for errors
- Verify you're not hitting rate limits (10 req/min)

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel AI SDK](https://sdk.vercel.ai/docs)
- [pgvector](https://github.com/pgvector/pgvector)
- [OpenAI API](https://platform.openai.com/docs)

## 📄 License

This project is for educational purposes as part of Web Development Lab 6.

## 🙏 Acknowledgments

Built as a demonstration of:
- Next.js 15 App Router architecture
- React 19 Server Components
- AI-powered applications with RAG
- Smart text-based search algorithms
- Modern full-stack development practices

**LITE VERSION Notes:**
- ✅ No database setup required
- ✅ Perfect for learning and development
- ✅ All core features working
- ✅ Easy to upgrade to full version later (with PostgreSQL + pgvector)

---

**Made with ❤️ using Next.js and AI**
