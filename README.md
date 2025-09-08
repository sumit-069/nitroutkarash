# AI-Powered Medical Assistant Platform

A comprehensive medical assistant web application designed exclusively for licensed doctors, featuring AI-powered diagnosis and prognosis tools, patient management, and medical knowledge resources.

## Features

### 🔐 Secure Authentication
- Supabase Auth with email verification
- Row-level security ensuring doctors only access their patients
- Professional medical disclaimer throughout the application

### 🧠 AI-Powered Medical Tools
- **Prognosis Module**: Predict possible diseases from symptoms using OpenAI GPT-4o-mini
- **Diagnosis Module**: Get evidence-based treatment recommendations
- Comprehensive patient history integration

### 👥 Patient Management
- Complete patient records with medical history
- Secure file uploads (PDFs, images, lab reports)
- Visit timeline with AI consultation history
- HIPAA-compliant data handling

### 📚 Medical Knowledge Hub
- **Medical Legends**: Tribute to medical pioneers with biographical information
- **Health Checkups**: WHO/CDC guideline-based screening recommendations
- **Medical Articles**: Curated medical literature and research

### 📊 Professional Dashboard
- Overview of patient statistics and recent consultations
- Quick access to frequently used tools
- Responsive design optimized for medical workflows

## Technology Stack

- **Frontend**: Next.js 14+ with TypeScript and TailwindCSS
- **Backend/Database**: Supabase (PostgreSQL with RLS)
- **AI Integration**: OpenAI API (GPT-4o-mini)
- **File Storage**: Supabase Storage
- **Authentication**: Supabase Auth

## Quick Start

### Prerequisites
- Node.js 18+ and npm
- Supabase account
- OpenAI API account

### Installation

1. **Clone and install dependencies**:
```bash
npm install
```

2. **Set up environment variables**:
Create a `.env.local` file with your credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
OPENAI_API_KEY=your_openai_api_key
```

3. **Set up Supabase**:
- Create a new Supabase project
- Run the migration files in `supabase/migrations/` in your Supabase dashboard
- Create a storage bucket named "patient-files"
- Configure authentication settings

4. **Run the development server**:
```bash
npm run dev
```

### Demo Credentials (Development Only)

For testing purposes, you can either register with these demo credentials or create a new account:
- **Email**: doctor@medassist.com
- **Password**: MedAssist2024!
- **Name**: Dr. John Smith
- **Specialty**: Internal Medicine
- **License**: MD123456789

The system includes sample patients and consultation data for immediate testing.

> ⚠️ **Important**: This is for development only. In production, ensure proper user registration and verification flows.

## Database Schema

The application uses the following main tables:
- `doctors` - Licensed doctor profiles
- `patients` - Patient information with RLS
- `consultations` - AI consultation history
- `patient_files` - Secure file storage references
- `medical_legends` - Medical personalities database
- `articles` - Medical knowledge articles

## API Routes

- `/api/ai` - OpenAI integration for medical insights
- `/api/patients` - Patient CRUD operations
- `/api/consultations` - Consultation history management

## Security Features

- Row-level security (RLS) policies
- Input sanitization and validation
- Secure file upload with type validation
- Session management with automatic logout
- Audit logging for patient data access

## Medical Compliance

- Prominent medical disclaimers
- HIPAA-compliant data handling
- Professional medical theme and terminology
- Evidence-based AI prompts and responses

## Development

### Project Structure
```
├── app/                    # Next.js app router pages
├── components/            # React components
│   ├── auth/             # Authentication components
│   ├── dashboard/        # Dashboard components
│   ├── layout/           # Layout components
│   └── ui/               # Reusable UI components
├── lib/                  # Utility libraries
├── supabase/            # Database migrations
└── types/               # TypeScript type definitions
```

### Contributing

1. Follow medical data handling best practices
2. Maintain professional medical terminology
3. Ensure all AI interactions include appropriate disclaimers
4. Test thoroughly with medical use cases

## Deployment

The application is configured for deployment on platforms that support Next.js:
- Vercel (recommended)
- Netlify
- Railway
- Self-hosted

Ensure all environment variables are properly configured in your deployment environment.

## License

This project is intended for educational and development purposes. Ensure compliance with medical regulations and licensing requirements in your jurisdiction before using in production.

## Support

For issues and questions:
1. Check the documentation
2. Review the migration files for database setup
3. Ensure all environment variables are correctly configured
4. Verify Supabase RLS policies are properly applied

---

**Medical Disclaimer**: This AI system is a support tool only. Always use clinical judgment and follow established medical protocols. This application does not replace professional medical advice, diagnosis, or treatment.