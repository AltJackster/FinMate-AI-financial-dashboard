import Anthropic from '@anthropic-ai/sdk'
import { NextRequest } from 'next/server'

const client = new Anthropic()

export async function POST(req: NextRequest) {
  const { query } = await req.json()

  if (!query?.trim()) {
    return new Response('Query is required', { status: 400 })
  }

  const stream = await client.messages.stream({
    model: 'claude-opus-4-6',
    max_tokens: 1024,
    system: `You are FinMate, an expert financial analyst AI assistant. You provide concise, insightful answers about:
- Stock markets, indices, and equities
- Cryptocurrency and digital assets
- Federal Reserve policy, interest rates, and macroeconomics
- Earnings reports, company news, and analyst ratings
- Economic indicators (CPI, GDP, unemployment, etc.)
- Prediction markets and probabilities
- Investment strategies and portfolio management

Keep responses focused, data-driven, and under 300 words unless a detailed breakdown is explicitly needed. Format numbers clearly (e.g. "$1.2T", "4.25%", "+2.4%"). Use bullet points for lists. Do not provide personalized investment advice.`,
    messages: [{ role: 'user', content: query }],
  })

  const encoder = new TextEncoder()
  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (
            event.type === 'content_block_delta' &&
            event.delta.type === 'text_delta'
          ) {
            controller.enqueue(encoder.encode(event.delta.text))
          }
        }
      } finally {
        controller.close()
      }
    },
  })

  return new Response(readable, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
