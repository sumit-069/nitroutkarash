import { NextRequest, NextResponse } from 'next/server'
import { generateMedicalInsight } from '@/lib/openai'
import { supabaseServer } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { prompt, context, type } = await request.json()
    
    if (!prompt || !context) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get the current user
    const authHeader = request.headers.get('Authorization')
    if (!authHeader) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const token = authHeader.replace('Bearer ', '')
    const { data: { user }, error: authError } = await supabaseServer.auth.getUser(token)

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      )
    }

    // Generate AI insight based on type
    let systemPrompt = ''
    if (type === 'prognosis') {
      systemPrompt = 'Predict possible diseases from symptoms: ' + prompt + '. Patient details: ' + context + '. Include risk levels and recommended diagnostic tests. Provide evidence-based analysis with differential diagnoses.'
    } else if (type === 'diagnosis') {
      systemPrompt = 'Suggest evidence-based treatments for: ' + prompt + '. Patient history: ' + context + '. Include similar case references and treatment protocols. Consider contraindications and monitoring requirements.'
    } else {
      systemPrompt = prompt + '. Context: ' + context
    }

    const aiResponse = await generateMedicalInsight(systemPrompt, context)

    return NextResponse.json({
      response: aiResponse,
      timestamp: new Date().toISOString(),
      disclaimer: 'This AI analysis is for reference only. Always use clinical judgment and follow established medical protocols.'
    })

  } catch (error: any) {
    console.error('AI API Error:', error)
    return NextResponse.json(
      { error: 'Failed to generate medical insight' },
      { status: 500 }
    )
  }
}