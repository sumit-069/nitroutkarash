/*
  # Sample Data for Medical Assistant Platform
  
  This migration populates the database with sample data for testing and demonstration.
  
  ## Data Inserted:
  1. Medical legends with comprehensive biographical information
  2. Sample medical articles across different specialties
  
  ## Features:
  - Diverse medical personalities from different countries and specialties
  - Comprehensive article library for medical reference
  - Featured content rotation system
*/

-- Insert sample medical legends
INSERT INTO medical_legends (name, specialty, country, image_url, biography, achievements, inspirational_quote) VALUES
('Dr. Alexander Fleming', 'Microbiology', 'United Kingdom', 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg', 'Scottish microbiologist best known for discovering penicillin, revolutionizing modern medicine and saving countless lives.', ARRAY['Discovered penicillin in 1928', 'Nobel Prize in Physiology or Medicine 1945', 'Knighted in 1944', 'Founded modern antibiotic therapy'], 'One sometimes finds what one is not looking for.'),

('Dr. Marie Curie', 'Radiology', 'France', 'https://images.pexels.com/photos/5726794/pexels-photo-5726794.jpeg', 'Polish-French physicist and chemist who pioneered research on radioactivity and was the first woman to win a Nobel Prize.', ARRAY['First woman to win Nobel Prize', 'Nobel Prize in Physics 1903', 'Nobel Prize in Chemistry 1911', 'Pioneered mobile X-ray units'], 'Nothing in life is to be feared, it is only to be understood.'),

('Dr. Paul Ehrlich', 'Immunology', 'Germany', 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg', 'German physician and scientist who laid the foundation for modern chemotherapy and immunology.', ARRAY['Nobel Prize in Physiology 1908', 'Father of modern chemotherapy', 'Magic bullet theory', 'Developed first effective syphilis treatment'], 'Success in research needs four Gs: Glück, Geduld, Geschick und Geld.'),

('Dr. Joseph Lister', 'Surgery', 'United Kingdom', 'https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg', 'British surgeon who pioneered antiseptic surgery, dramatically reducing post-operative infections and mortality.', ARRAY['Introduced antiseptic surgery', 'Reduced surgical mortality rates', 'Promoted carbolic acid use', 'Father of modern surgery'], 'It is our proud office to tend the fleshly tabernacle of the immortal spirit.'),

('Dr. Ignaz Semmelweis', 'Obstetrics', 'Hungary', 'https://images.pexels.com/photos/5327580/pexels-photo-5327580.jpeg', 'Hungarian physician known as the savior of mothers for introducing hand disinfection in obstetrical clinics.', ARRAY['Reduced childbed fever mortality', 'Pioneered hand hygiene', 'Introduced chlorine handwashing', 'Saved countless mothers lives'], 'When I look back upon the past, I can only dispel the sadness which falls upon me by gazing into that happy future.'),

('Dr. Edward Jenner', 'Immunology', 'United Kingdom', 'https://images.pexels.com/photos/5327652/pexels-photo-5327652.jpeg', 'English physician who created the world''s first vaccine for smallpox, leading to its eventual eradication.', ARRAY['Created first vaccine', 'Father of immunology', 'Eradicated smallpox', 'Saved millions of lives'], 'The deviation of man from the state in which he was originally placed by nature seems to have proved to him a prolific source of diseases.'),

('Dr. William Harvey', 'Cardiology', 'United Kingdom', 'https://images.pexels.com/photos/5726888/pexels-photo-5726888.jpeg', 'English physician who described the circulation of blood in the human body, revolutionizing cardiovascular medicine.', ARRAY['Described blood circulation', 'Father of modern cardiology', 'Disproved ancient medical theories', 'Wrote De Motu Cordis'], 'All we know is still infinitely less than all that remains unknown.'),

('Dr. Andreas Vesalius', 'Anatomy', 'Belgium', 'https://images.pexels.com/photos/5327589/pexels-photo-5327589.jpeg', 'Flemish anatomist who revolutionized the study of human anatomy through direct observation and dissection.', ARRAY['Father of modern anatomy', 'Corrected Galenic errors', 'Wrote De Humani Corporis Fabrica', 'Reformed medical education'], 'I am not accustomed to saying anything with certainty after only one or two observations.');

-- Insert sample medical articles
INSERT INTO articles (title, category, content, author, featured) VALUES
('Understanding Hypertension: Latest Guidelines and Treatment Approaches', 'Cardiology', 'Hypertension affects nearly 1.3 billion people worldwide and remains a leading risk factor for cardiovascular disease. Recent guidelines emphasize the importance of accurate blood pressure measurement, lifestyle modifications, and personalized treatment approaches. The 2023 ESC Guidelines recommend a target BP of <130/80 mmHg for most patients, with consideration of individual risk factors and comorbidities. First-line therapy typically includes ACE inhibitors, ARBs, calcium channel blockers, or thiazide diuretics. Patient education and regular monitoring are crucial for optimal outcomes.', 'Dr. Sarah Johnson', true),

('Diabetes Management in the Modern Era: Technology and Personalized Care', 'Endocrinology', 'The landscape of diabetes management has evolved significantly with continuous glucose monitoring (CGM) and insulin pump therapy. Current evidence supports the use of CGM in both type 1 and type 2 diabetes patients for improved glycemic control and reduced hypoglycemic episodes. The integration of artificial intelligence in glucose prediction algorithms shows promise for future automated insulin delivery systems. Healthcare providers should consider individual patient factors, lifestyle, and preferences when recommending technology-assisted management strategies.', 'Dr. Michael Chen', false),

('Mental Health in Healthcare Settings: Recognition and Early Intervention', 'Mental Health', 'Healthcare workers face unique mental health challenges, with burnout rates reaching epidemic proportions. Early recognition of anxiety, depression, and burnout symptoms is crucial for intervention. Evidence-based approaches include peer support programs, mindfulness-based interventions, and systematic organizational changes to reduce work-related stressors. The implementation of mental health screening tools and accessible counseling services can significantly improve outcomes for both healthcare workers and patient care quality.', 'Dr. Emma Rodriguez', false),

('Infectious Disease Preparedness: Lessons from Recent Pandemics', 'Infectious Diseases', 'The COVID-19 pandemic highlighted critical gaps in global infectious disease preparedness. Key lessons include the importance of robust surveillance systems, rapid diagnostic capabilities, and flexible healthcare infrastructure. Future preparedness strategies should focus on strengthening laboratory networks, maintaining strategic reserves of medical supplies, and developing adaptable treatment protocols. International cooperation and information sharing remain essential components of effective pandemic response.', 'Dr. James Wilson', true),

('Advances in Cancer Immunotherapy: Current Applications and Future Directions', 'Oncology', 'Immunotherapy has revolutionized cancer treatment across multiple tumor types. Checkpoint inhibitors, CAR-T cell therapy, and cancer vaccines represent major therapeutic advances. Current research focuses on combination therapies, biomarker identification, and overcoming resistance mechanisms. The integration of precision medicine approaches, including tumor sequencing and immune profiling, enables personalized treatment selection. Ongoing clinical trials continue to expand the scope of immunotherapeutic applications in oncology.', 'Dr. Lisa Park', false),

('Antimicrobial Stewardship: Combating Resistance in Clinical Practice', 'Infectious Diseases', 'Antimicrobial resistance poses a significant threat to modern medicine. Effective stewardship programs require multidisciplinary collaboration, diagnostic stewardship, and continuous monitoring of prescribing patterns. Key strategies include rapid diagnostic testing, de-escalation protocols, and duration optimization. Educational initiatives for healthcare providers and patients are essential for promoting appropriate antimicrobial use. Regular surveillance and feedback mechanisms help maintain program effectiveness and adapt to emerging resistance patterns.', 'Dr. Robert Kim', false);