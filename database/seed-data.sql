-- CQC Assessment Application Seed Data
-- Run this SQL after creating the schema to populate initial data

-- Insert CQC Quality Statements
-- These are based on the CQC's Key Lines of Enquiry (KLOEs)

INSERT INTO public.quality_statements (code, title, description, category, subcategory, guidance_text) VALUES

-- SAFE Domain
('S1.1', 'Learning from incidents and complaints', 'How does the service learn from incidents, complaints and other feedback to improve care?', 'Safe', 'Learning Culture', 'Look for evidence of systematic learning from incidents, near misses, complaints and feedback. Consider how this learning is shared and implemented.'),
('S1.2', 'Safeguarding processes', 'How effective are safeguarding processes and procedures?', 'Safe', 'Safeguarding', 'Assess the robustness of safeguarding policies, staff training, and reporting mechanisms. Consider how well the service protects people from abuse and neglect.'),
('S1.3', 'Risk assessment and management', 'How well does the service assess and manage risks to people who use services?', 'Safe', 'Risk Management', 'Evaluate risk assessment processes, risk registers, and mitigation strategies. Consider both individual and organizational risks.'),
('S1.4', 'Infection prevention and control', 'How effective are infection prevention and control measures?', 'Safe', 'Infection Control', 'Review IPC policies, procedures, training, and compliance. Consider environmental cleanliness and outbreak management.'),
('S1.5', 'Medicine management', 'How safe and effective is medicine management?', 'Safe', 'Medicines', 'Assess medicine storage, administration, monitoring, and review processes. Consider staff competency and error reporting.'),

-- EFFECTIVE Domain
('E1.1', 'Evidence-based care', 'Is care and treatment based on current evidence and best practice?', 'Effective', 'Evidence-Based Practice', 'Look for use of NICE guidelines, clinical standards, and research evidence in care planning and delivery.'),
('E1.2', 'Monitoring and improving outcomes', 'How does the service monitor and improve patient outcomes?', 'Effective', 'Outcomes', 'Assess outcome measurement, benchmarking, and improvement activities. Consider both clinical and patient-reported outcomes.'),
('E1.3', 'Staff competency and training', 'Do staff have the right skills and competencies to deliver effective care?', 'Effective', 'Competency', 'Review staff training records, competency assessments, and professional development. Consider role-specific requirements.'),
('E1.4', 'Multi-disciplinary working', 'How effective is multi-disciplinary and multi-agency working?', 'Effective', 'Collaboration', 'Evaluate teamwork, communication, and coordination between different professionals and organizations.'),
('E1.5', 'Assessment and care planning', 'How comprehensive and person-centered are assessments and care plans?', 'Effective', 'Care Planning', 'Review assessment processes, care plan quality, and involvement of people in their care planning.'),

-- CARING Domain
('C1.1', 'Dignity and respect', 'Are people treated with dignity, respect and compassion?', 'Caring', 'Dignity', 'Observe interactions between staff and people using services. Consider privacy, confidentiality, and respectful communication.'),
('C1.2', 'Person-centered care', 'Is care tailored to individual needs and preferences?', 'Caring', 'Personalization', 'Assess how well services are adapted to individual preferences, cultural needs, and personal circumstances.'),
('C1.3', 'Emotional support', 'Do people receive appropriate emotional and psychological support?', 'Caring', 'Support', 'Consider availability of counseling, chaplaincy, and other support services. Assess staff skills in providing emotional care.'),
('C1.4', 'Involvement in care decisions', 'Are people involved in decisions about their care and treatment?', 'Caring', 'Involvement', 'Review consent processes, shared decision-making, and how people are supported to make informed choices.'),
('C1.5', 'Family and carer involvement', 'How well are families and carers involved and supported?', 'Caring', 'Family Support', 'Assess communication with families, visiting arrangements, and support for carers.'),

-- RESPONSIVE Domain
('R1.1', 'Access to services', 'How accessible are services to those who need them?', 'Responsive', 'Access', 'Consider referral processes, waiting times, geographical access, and accessibility for people with disabilities.'),
('R1.2', 'Meeting diverse needs', 'How well does the service meet the needs of different groups?', 'Responsive', 'Diversity', 'Assess provision for different age groups, ethnicities, religions, sexual orientations, and disabilities.'),
('R1.3', 'Complaints handling', 'How effectively are complaints handled and resolved?', 'Responsive', 'Complaints', 'Review complaints procedures, response times, resolution rates, and learning from complaints.'),
('R1.4', 'Flexibility and choice', 'How flexible are services in meeting individual preferences?', 'Responsive', 'Flexibility', 'Consider appointment systems, service delivery options, and accommodation of individual preferences.'),
('R1.5', 'Information and communication', 'How well does the service provide information and communicate with people?', 'Responsive', 'Communication', 'Assess information provision, communication methods, and accessibility of information for different groups.'),

-- WELL-LED Domain
('W1.1', 'Leadership and management', 'Is there clear and effective leadership at all levels?', 'Well-led', 'Leadership', 'Assess leadership skills, management structures, and accountability arrangements. Consider visibility and approachability of leaders.'),
('W1.2', 'Governance and risk management', 'Are there robust governance and risk management systems?', 'Well-led', 'Governance', 'Review governance structures, risk management frameworks, and oversight arrangements. Consider board effectiveness where applicable.'),
('W1.3', 'Culture and values', 'Is there a positive culture that supports high-quality care?', 'Well-led', 'Culture', 'Assess organizational culture, staff morale, and alignment with stated values. Consider psychological safety and openness.'),
('W1.4', 'Quality improvement', 'How committed is the organization to continuous improvement?', 'Well-led', 'Improvement', 'Review quality improvement activities, innovation, and learning culture. Consider use of data and feedback for improvement.'),
('W1.5', 'Sustainability and planning', 'How well does the service plan for the future and ensure sustainability?', 'Well-led', 'Sustainability', 'Assess strategic planning, financial management, workforce planning, and succession planning.'),
('W1.6', 'Partnership working', 'How effective are partnerships and collaborative working arrangements?', 'Well-led', 'Partnerships', 'Review partnerships with other organizations, stakeholder engagement, and collaborative improvement initiatives.');

-- Insert sample assessment templates
INSERT INTO public.assessment_templates (name, description, template_data, is_public) VALUES
('Comprehensive CQC Assessment', 'Full CQC assessment covering all five domains', '{
  "domains": ["Safe", "Effective", "Caring", "Responsive", "Well-led"],
  "include_all_statements": true,
  "evidence_requirements": {
    "minimum_per_statement": 2,
    "types_required": ["document", "observation"]
  },
  "scoring_guidance": {
    "1": "Inadequate - Significant concerns that require immediate action",
    "2": "Requires Improvement - Some concerns that need to be addressed", 
    "3": "Good - Meeting expectations with some areas of good practice",
    "4": "Outstanding - Exceptional practice that should be shared"
  }
}', true),

('Focused Assessment - Safe Domain', 'Focused assessment concentrating on safety aspects', '{
  "domains": ["Safe"],
  "include_all_statements": true,
  "focus_areas": ["incident_management", "safeguarding", "risk_management"],
  "evidence_requirements": {
    "minimum_per_statement": 3,
    "types_required": ["document", "interview", "observation"]
  }
}', true),

('Follow-up Assessment Template', 'Template for follow-up assessments after previous concerns', '{
  "assessment_type": "follow_up",
  "focus_on_previous_concerns": true,
  "evidence_requirements": {
    "minimum_per_statement": 2,
    "improvement_evidence_required": true
  }
}', true);

-- Create storage buckets (run these in Supabase dashboard or via API)
-- These are SQL comments as bucket creation is typically done via Supabase dashboard

/*
-- Evidence Files Bucket
INSERT INTO storage.buckets (id, name, public) VALUES ('evidence-files', 'evidence-files', false);

-- Report Exports Bucket  
INSERT INTO storage.buckets (id, name, public) VALUES ('report-exports', 'report-exports', false);

-- Storage policies for evidence files
CREATE POLICY "Users can upload evidence files" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'evidence-files' AND
    auth.role() = 'authenticated'
  );

CREATE POLICY "Users can read evidence files" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'evidence-files' AND
    auth.role() = 'authenticated'
  );

-- Storage policies for report exports
CREATE POLICY "Users can upload report exports" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'report-exports' AND
    auth.role() = 'authenticated'
  );

CREATE POLICY "Users can read report exports" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'report-exports' AND
    auth.role() = 'authenticated'
  );
*/