export interface Patient {
  id: string
  doctor_id: string
  name: string
  age: number
  gender: 'male' | 'female' | 'other'
  medical_history: string
  contact_info: string
  created_at: string
  updated_at: string
}

export interface Consultation {
  id: string
  patient_id: string
  doctor_id: string
  type: 'prognosis' | 'diagnosis'
  symptoms: string
  ai_response: string
  doctor_notes: string
  created_at: string
}

export interface PatientFile {
  id: string
  patient_id: string
  doctor_id: string
  file_url: string
  file_type: string
  file_name: string
  notes: string
  created_at: string
}

export interface MedicalLegend {
  id: string
  name: string
  specialty: string
  country: string
  image_url: string
  biography: string
  achievements: string[]
  inspirational_quote: string
  created_at: string
}

export interface Article {
  id: string
  title: string
  category: string
  content: string
  author: string
  publication_date: string
  featured: boolean
  created_at: string
}

export interface Doctor {
  id: string
  user_id: string
  name: string
  specialty: string
  license_number: string
  email: string
  created_at: string
}