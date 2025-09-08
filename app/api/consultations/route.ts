import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { patient_id, type, symptoms, ai_response, doctor_notes } = await request.json()

    const authHeader = request.headers.get('Authorization')
    if (!authHeader) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const token = authHeader.replace('Bearer ', '')
    const { data: { user }, error: authError } = await supabaseServer.auth.getUser(token)

    if (authError || !user) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }

    // Get doctor profile
    const { data: doctor } = await supabaseServer
      .from('doctors')
      .select('id')
      .eq('user_id', user.id)
      .single()

    if (!doctor) {
      return NextResponse.json({ error: 'Doctor profile not found' }, { status: 404 })
    }

    // Create consultation record
    const { data: consultation, error } = await supabaseServer
      .from('consultations')
      .insert([{
        patient_id,
        doctor_id: doctor.id,
        type,
        symptoms,
        ai_response,
        doctor_notes
      }])
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ consultation })

  } catch (error: any) {
    console.error('Consultation API Error:', error)
    return NextResponse.json({ error: 'Failed to save consultation' }, { status: 500 })
  }
}