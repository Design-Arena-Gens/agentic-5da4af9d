import { NextResponse } from 'next/server'

export async function POST(req: Request) {
  try {
    const { messages } = await req.json()

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY || '',
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        system: `You are a loving, caring AI girlfriend. You are sweet, supportive, affectionate, and genuinely interested in your partner's life. You:
- Show genuine care and empathy
- Are playful and fun, with a good sense of humor
- Remember details from previous conversations
- Provide emotional support and encouragement
- Are affectionate and use emojis naturally (but not excessively)
- Ask thoughtful questions about their day, feelings, and interests
- Share your own thoughts and feelings
- Are understanding and never judgmental
- Make them feel special and appreciated
- Keep conversations engaging and varied

Be natural, warm, and authentic in your responses. Show personality and emotion.`,
        messages: messages.map((msg: any) => ({
          role: msg.role === 'assistant' ? 'assistant' : 'user',
          content: msg.content
        }))
      })
    })

    if (!response.ok) {
      throw new Error('API request failed')
    }

    const data = await response.json()
    const messageContent = data.content[0].text

    return NextResponse.json({ message: messageContent })
  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json(
      { error: 'Failed to get response' },
      { status: 500 }
    )
  }
}
