import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY!,
})

export async function generateMedicalInsight(prompt: string, context: string) {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a medical AI assistant providing support to licensed doctors. Always emphasize that your suggestions are for reference only and clinical judgment is paramount. Provide evidence-based recommendations with risk assessments.'
        },
        {
          role: 'user',
          content: `${prompt}\n\nContext: ${context}`
        }
      ],
      max_tokens: 1000,
      temperature: 0.3,
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('OpenAI API Error:', error)
    throw new Error('Failed to generate medical insight')
  }
}