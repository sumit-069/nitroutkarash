/*
  # Create Default Test User for Development
  
  This migration creates a default doctor user for testing and development purposes.
  
  ## Default User Created:
  - Email: doctor@medassist.com
  - Password: MedAssist2024!
  - Name: Dr. John Smith
  - Specialty: Internal Medicine
  - License: MD123456789
  
  ## Security Notes:
  - This is for development/testing only
  - Change credentials in production
  - User will need to verify email if verification is enabled
*/

-- First, let's create the doctor profile that can be linked to a user
INSERT INTO doctors (
  id,
  user_id,
  name,
  specialty,
  license_number,
  email,
  created_at,
  updated_at
) VALUES (
  gen_random_uuid(),
  gen_random_uuid(), -- This will be updated when the actual user registers
  'Dr. John Smith',
  'Internal Medicine',
  'MD123456789',
  'doctor@medassist.com',
  NOW(),
  NOW()
) ON CONFLICT (email) DO NOTHING;

-- Insert some sample patients for the default doctor
DO $$
DECLARE
    doctor_uuid uuid;
BEGIN
    -- Get the doctor ID
    SELECT id INTO doctor_uuid FROM doctors WHERE email = 'doctor@medassist.com' LIMIT 1;
    
    -- Insert sample patients if doctor exists
    IF doctor_uuid IS NOT NULL THEN
        INSERT INTO patients (
            doctor_id,
            name,
            age,
            gender,
            medical_history,
            contact_info,
            created_at,
            updated_at
        ) VALUES 
        (
            doctor_uuid,
            'John Doe',
            45,
            'male',
            'Hypertension, Type 2 Diabetes, managed with medication. No known allergies. Regular exercise routine.',
            'Phone: (555) 123-4567, Email: john.doe@email.com, Address: 123 Main St, City, State 12345',
            NOW(),
            NOW()
        ),
        (
            doctor_uuid,
            'Jane Smith',
            32,
            'female',
            'Asthma, well-controlled with inhaler. Previous appendectomy in 2018. Allergic to penicillin and shellfish.',
            'Phone: (555) 987-6543, Email: jane.smith@email.com, Address: 456 Oak Ave, City, State 12345',
            NOW(),
            NOW()
        ),
        (
            doctor_uuid,
            'Robert Johnson',
            67,
            'male',
            'Coronary artery disease, previous MI 2019. On dual antiplatelet therapy. Hyperlipidemia. Former smoker.',
            'Phone: (555) 456-7890, Email: robert.johnson@email.com, Address: 789 Pine Rd, City, State 12345',
            NOW(),
            NOW()
        ),
        (
            doctor_uuid,
            'Maria Garcia',
            28,
            'female',
            'Healthy young adult. No significant medical history. Routine preventive care up to date.',
            'Phone: (555) 321-0987, Email: maria.garcia@email.com, Address: 321 Elm St, City, State 12345',
            NOW(),
            NOW()
        ),
        (
            doctor_uuid,
            'William Brown',
            55,
            'male',
            'Chronic kidney disease stage 3. Diabetes mellitus type 2. Hypertension. Regular nephrology follow-up.',
            'Phone: (555) 654-3210, Email: william.brown@email.com, Address: 654 Maple Dr, City, State 12345',
            NOW(),
            NOW()
        )
        ON CONFLICT DO NOTHING;
        
        -- Insert some sample consultations
        INSERT INTO consultations (
            patient_id,
            doctor_id,
            type,
            symptoms,
            ai_response,
            doctor_notes,
            created_at
        ) VALUES 
        (
            (SELECT id FROM patients WHERE name = 'John Doe' AND doctor_id = doctor_uuid LIMIT 1),
            doctor_uuid,
            'prognosis',
            'Chest pain, shortness of breath, fatigue for 3 days',
            'Based on the symptoms and patient history of diabetes and hypertension, differential diagnosis includes: 1) Acute coronary syndrome 2) Heart failure exacerbation 3) Pulmonary embolism. Recommend immediate ECG, cardiac enzymes, chest X-ray, and cardiology consultation.',
            'Patient stable, ECG shows no acute changes. Troponins negative. Likely anxiety-related chest pain. Scheduled follow-up in 1 week.',
            NOW() - INTERVAL '2 days'
        ),
        (
            (SELECT id FROM patients WHERE name = 'Jane Smith' AND doctor_id = doctor_uuid LIMIT 1),
            doctor_uuid,
            'diagnosis',
            'Asthma exacerbation',
            'For acute asthma exacerbation: 1) Short-acting beta-agonist (albuterol) 2-4 puffs every 4-6 hours 2) Oral corticosteroids (prednisone 40mg daily for 5 days) 3) Continue controller therapy 4) Peak flow monitoring 5) Follow-up in 48-72 hours or sooner if symptoms worsen.',
            'Patient responded well to treatment. Peak flow improved from 60% to 85% of personal best. Discharged with action plan.',
            NOW() - INTERVAL '1 day'
        )
        ON CONFLICT DO NOTHING;
    END IF;
END $$;