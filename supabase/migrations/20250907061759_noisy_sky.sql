/*
  # Create Default Test User and Doctor Profile
  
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

-- Insert default user into auth.users (this requires admin privileges)
-- Note: In production, users should register through the application
DO $$
DECLARE
    user_id uuid;
BEGIN
    -- Insert into auth.users table (requires supabase admin)
    INSERT INTO auth.users (
        instance_id,
        id,
        aud,
        role,
        email,
        encrypted_password,
        email_confirmed_at,
        recovery_sent_at,
        last_sign_in_at,
        raw_app_meta_data,
        raw_user_meta_data,
        created_at,
        updated_at,
        confirmation_token,
        email_change,
        email_change_token_new,
        recovery_token
    ) VALUES (
        '00000000-0000-0000-0000-000000000000',
        gen_random_uuid(),
        'authenticated',
        'authenticated',
        'doctor@medassist.com',
        crypt('MedAssist2024!', gen_salt('bf')),
        NOW(),
        NOW(),
        NOW(),
        '{"provider": "email", "providers": ["email"]}',
        '{"name": "Dr. John Smith", "specialty": "Internal Medicine", "license_number": "MD123456789"}',
        NOW(),
        NOW(),
        '',
        '',
        '',
        ''
    ) RETURNING id INTO user_id;

    -- Insert corresponding doctor profile
    INSERT INTO doctors (
        user_id,
        name,
        specialty,
        license_number,
        email
    ) VALUES (
        user_id,
        'Dr. John Smith',
        'Internal Medicine',
        'MD123456789',
        'doctor@medassist.com'
    );

    -- Insert some sample patients for the default doctor
    INSERT INTO patients (
        doctor_id,
        name,
        age,
        gender,
        medical_history,
        contact_info
    ) VALUES 
    (
        (SELECT id FROM doctors WHERE email = 'doctor@medassist.com'),
        'John Doe',
        45,
        'male',
        'Hypertension, Type 2 Diabetes, managed with medication. No known allergies.',
        'Phone: (555) 123-4567, Email: john.doe@email.com'
    ),
    (
        (SELECT id FROM doctors WHERE email = 'doctor@medassist.com'),
        'Jane Smith',
        32,
        'female',
        'Asthma, well-controlled. Previous appendectomy in 2018. Allergic to penicillin.',
        'Phone: (555) 987-6543, Email: jane.smith@email.com'
    ),
    (
        (SELECT id FROM doctors WHERE email = 'doctor@medassist.com'),
        'Robert Johnson',
        67,
        'male',
        'Coronary artery disease, previous MI 2019. On dual antiplatelet therapy. Hyperlipidemia.',
        'Phone: (555) 456-7890, Email: robert.johnson@email.com'
    );

EXCEPTION
    WHEN others THEN
        -- If direct auth.users insertion fails, create a placeholder doctor profile
        -- The user will need to register normally through the application
        RAISE NOTICE 'Could not create auth user directly. Creating placeholder doctor profile.';
        
        -- Create a placeholder doctor that can be linked when user registers
        INSERT INTO doctors (
            user_id,
            name,
            specialty,
            license_number,
            email
        ) VALUES (
            gen_random_uuid(), -- Temporary UUID, will be updated when user registers
            'Dr. John Smith (Demo)',
            'Internal Medicine',
            'MD123456789',
            'doctor@medassist.com'
        );
END $$;