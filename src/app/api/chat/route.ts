import { streamText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { searchDocuments } from '@/lib/db';
import { getMockResponse } from '@/lib/mockAI';

export const maxDuration = 30; // Maximum duration for streaming

// Check if running in DEMO MODE (no OpenAI API key)
const DEMO_MODE = !process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'demo';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return new Response('Invalid request: messages array is required', { status: 400 });
    }
    
    // Get the last user message
    const lastMessage = messages[messages.length - 1];
    
    if (!lastMessage || !lastMessage.content) {
      return new Response('Invalid request: message content is required', { status: 400 });
    }
    
    const userQuery = lastMessage.content;
    
    // DEMO MODE: Use mock responses
    if (DEMO_MODE) {
      const mockResponse = getMockResponse(userQuery);
      
      // Create a streaming response compatible with Vercel AI SDK
      const encoder = new TextEncoder();
      const stream = new ReadableStream({
        async start(controller) {
          // Vercel AI SDK expects: 0:"text"\n format with proper JSON escaping
          const words = mockResponse.split(' ');
          for (let i = 0; i < words.length; i++) {
            const word = words[i] + (i < words.length - 1 ? ' ' : '');
            // Properly escape for JSON: newlines, quotes, backslashes
            const escaped = word
              .replace(/\\/g, '\\\\')  // Escape backslashes first
              .replace(/"/g, '\\"')     // Escape quotes
              .replace(/\n/g, '\\n')    // Escape newlines
              .replace(/\r/g, '\\r')    // Escape carriage returns
              .replace(/\t/g, '\\t');   // Escape tabs
            
            const formatted = `0:"${escaped}"\n`;
            controller.enqueue(encoder.encode(formatted));
            await new Promise(resolve => setTimeout(resolve, 30)); // Simulate delay
          }
          controller.close();
        },
      });
      
      return new Response(stream, {
        headers: {
          'Content-Type': 'text/plain; charset=utf-8',
          'X-Content-Type-Options': 'nosniff',
          'X-Demo-Mode': 'true',
        },
      });
    }
    
    // PRODUCTION MODE: Use OpenAI API
    // Search for similar documents using text matching
    const similarDocs = await searchDocuments(userQuery, 3);
    
    // Build context from similar documents
    const context = similarDocs
      .map((doc) => {
        return `Document: ${doc.title}
Category: ${doc.category}
Content: ${doc.content.substring(0, 2000)}...
Similarity: ${(doc.similarity! * 100).toFixed(1)}%`;
      })
      .join('\n\n---\n\n');
    
    // System prompt for the AI
    const systemPrompt = `You are a helpful Next.js documentation assistant. Your role is to answer questions about Next.js based on the provided documentation context.

Guidelines:
- Answer questions based ONLY on the provided documentation context
- Be concise but comprehensive in your explanations
- Use code examples when relevant
- If the context doesn't contain enough information to answer the question, say so
- Format your responses using Markdown
- Be friendly and encouraging
- When showing code, use proper syntax highlighting with language tags

Documentation Context:
${context}

If the user's question is not related to the context provided, politely explain that you can only help with Next.js topics covered in the documentation.`;
    
    // Stream the AI response using Vercel AI SDK
    const result = await streamText({
      model: openai('gpt-4-turbo'),
      system: systemPrompt,
      messages,
      temperature: 0.7,
      maxTokens: 1000,
    });
    
    // Return streaming response
    return result.toDataStreamResponse();
    
  } catch (error) {
    console.error('Chat API Error:', error);
    
    // Handle specific errors
    if (error instanceof Error) {
      if (error.message.includes('API key')) {
        return new Response('OpenAI API key is not configured', { status: 500 });
      }
      if (error.message.includes('database')) {
        return new Response('Database connection error', { status: 500 });
      }
    }
    
    return new Response('An error occurred while processing your request', { status: 500 });
  }
}
