import { NextRequest, NextResponse } from 'next/server'
import { supabaseServer } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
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

    // Get patients for this doctor
    const { data: patients, error } = await supabaseServer
      .from('patients')
      .select('*')
      .eq('doctor_id', doctor.id)
      .order('created_at', { ascending: false })

    if (error) throw error

    return NextResponse.json({ patients })

  } catch (error: any) {
    console.error('Patients API Error:', error)
    return NextResponse.json({ error: 'Failed to fetch patients' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const { name, age, gender, medical_history, contact_info } = await request.json()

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

    // Create patient
    const { data: patient, error } = await supabaseServer
      .from('patients')
      .insert([{
        doctor_id: doctor.id,
        name,
        age,
        gender,
        medical_history,
        contact_info
      }])
      .select()
      .single()

    if (error) throw error

    return NextResponse.json({ patient })

  } catch (error: any) {
    console.error('Create Patient Error:', error)
    return NextResponse.json({ error: 'Failed to create patient' }, { status: 500 })
  }
}