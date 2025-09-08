/*
  # Medical Assistant Database Schema

  This migration creates the complete database schema for the AI-powered medical assistant platform.

  ## Tables Created:
  1. **doctors** - Licensed doctor profiles
  2. **patients** - Patient information with RLS
  3. **consultations** - AI consultation history
  4. **patient_files** - Secure file storage references
  5. **medical_legends** - Medical personalities database
  6. **articles** - Medical knowledge articles

  ## Security:
  - Row Level Security enabled on all tables
  - Doctors can only access their own patients and data
  - File access restricted by doctor-patient relationships
  
  ## Features:
  - Comprehensive patient management
  - AI consultation tracking
  - Secure file storage integration
  - Medical knowledge management
*/

-- Create doctors table
CREATE TABLE IF NOT EXISTS doctors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  specialty text NOT NULL,
  license_number text UNIQUE NOT NULL,
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create patients table
CREATE TABLE IF NOT EXISTS patients (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  doctor_id uuid REFERENCES doctors(id) ON DELETE CASCADE,
  name text NOT NULL,
  age integer NOT NULL,
  gender text CHECK (gender IN ('male', 'female', 'other')),
  medical_history text DEFAULT '',
  contact_info text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create consultations table
CREATE TABLE IF NOT EXISTS consultations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES patients(id) ON DELETE CASCADE,
  doctor_id uuid REFERENCES doctors(id) ON DELETE CASCADE,
  type text CHECK (type IN ('prognosis', 'diagnosis')),
  symptoms text NOT NULL,
  ai_response text NOT NULL,
  doctor_notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create patient_files table
CREATE TABLE IF NOT EXISTS patient_files (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id uuid REFERENCES patients(id) ON DELETE CASCADE,
  doctor_id uuid REFERENCES doctors(id) ON DELETE CASCADE,
  file_url text NOT NULL,
  file_type text NOT NULL,
  file_name text NOT NULL,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

-- Create medical_legends table
CREATE TABLE IF NOT EXISTS medical_legends (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  specialty text NOT NULL,
  country text NOT NULL,
  image_url text NOT NULL,
  biography text NOT NULL,
  achievements text[] DEFAULT '{}',
  inspirational_quote text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create articles table
CREATE TABLE IF NOT EXISTS articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  category text NOT NULL,
  content text NOT NULL,
  author text NOT NULL,
  publication_date date DEFAULT CURRENT_DATE,
  featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE doctors ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;
ALTER TABLE patient_files ENABLE ROW LEVEL SECURITY;
ALTER TABLE medical_legends ENABLE ROW LEVEL SECURITY;
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

-- Doctors can manage their own profile
CREATE POLICY "Doctors can manage own profile" ON doctors
  FOR ALL TO authenticated
  USING (auth.uid() = user_id);

-- Doctors can only access their own patients
CREATE POLICY "Doctors can access own patients" ON patients
  FOR ALL TO authenticated
  USING (doctor_id IN (SELECT id FROM doctors WHERE user_id = auth.uid()));

-- Doctors can only access consultations for their patients
CREATE POLICY "Doctors can access own consultations" ON consultations
  FOR ALL TO authenticated
  USING (doctor_id IN (SELECT id FROM doctors WHERE user_id = auth.uid()));

-- Doctors can only access files for their patients
CREATE POLICY "Doctors can access own patient files" ON patient_files
  FOR ALL TO authenticated
  USING (doctor_id IN (SELECT id FROM doctors WHERE user_id = auth.uid()));

-- Medical legends are readable by all authenticated users
CREATE POLICY "Medical legends are readable" ON medical_legends
  FOR SELECT TO authenticated
  USING (true);

-- Articles are readable by all authenticated users
CREATE POLICY "Articles are readable" ON articles
  FOR SELECT TO authenticated
  USING (true);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_patients_doctor_id ON patients(doctor_id);
CREATE INDEX IF NOT EXISTS idx_consultations_patient_id ON consultations(patient_id);
CREATE INDEX IF NOT EXISTS idx_consultations_doctor_id ON consultations(doctor_id);
CREATE INDEX IF NOT EXISTS idx_patient_files_patient_id ON patient_files(patient_id);
CREATE INDEX IF NOT EXISTS idx_medical_legends_specialty ON medical_legends(specialty);
CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category);