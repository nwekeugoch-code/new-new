import jsPDF from 'jspdf';
import 'jspdf-autotable';

// Helper function to add header to PDF
const addPDFHeader = (doc, title, subtitle = '') => {
    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text(title, 20, 30);
    
    if (subtitle) {
        doc.setFontSize(12);
        doc.setFont('helvetica', 'normal');
        doc.text(subtitle, 20, 40);
    }
    
    // Add date
    doc.setFontSize(10);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, subtitle ? 50 : 40);
    
    return subtitle ? 60 : 50;
};

// Helper function to add footer
const addPDFFooter = (doc) => {
    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.text(`Page ${i} of ${pageCount}`, doc.internal.pageSize.width - 30, doc.internal.pageSize.height - 10);
    }
};

export const generateFeedbackFormPDF = () => {
    const doc = new jsPDF();
    let yPos = addPDFHeader(doc, 'Service User & Family Feedback Form', 'Gathering feedback on care experiences');
    
    yPos += 10;
    
    // Form fields
    const formFields = [
        { label: 'Date:', type: 'line' },
        { label: 'Service User Name:', type: 'line' },
        { label: 'Relationship to Service User:', type: 'line' },
        { label: 'Contact Information:', type: 'line' },
        { label: 'Service/Department:', type: 'line' },
        { label: 'Staff Member(s) Involved:', type: 'line' },
        { label: 'Overall satisfaction with care received:', type: 'rating' },
        { label: 'What went well?', type: 'text' },
        { label: 'What could be improved?', type: 'text' },
        { label: 'How did staff communicate with you?', type: 'text' },
        { label: 'Did you feel involved in care decisions?', type: 'text' },
        { label: 'Would you recommend our service?', type: 'text' },
        { label: 'Additional comments:', type: 'text' }
    ];
    
    formFields.forEach(field => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(field.label, 20, yPos);
        
        if (field.type === 'line') {
            doc.line(20 + doc.getTextWidth(field.label) + 5, yPos, 190, yPos);
            yPos += 15;
        } else if (field.type === 'rating') {
            yPos += 5;
            doc.setFont('helvetica', 'normal');
            doc.text('☐ Excellent  ☐ Good  ☐ Fair  ☐ Poor', 30, yPos);
            yPos += 15;
        } else if (field.type === 'text') {
            yPos += 5;
            for (let i = 0; i < 3; i++) {
                doc.line(20, yPos, 190, yPos);
                yPos += 8;
            }
            yPos += 5;
        }
    });
    
    addPDFFooter(doc);
    doc.save('service-user-feedback-form.pdf');
};

export const generateComplaintsLogPDF = () => {
    const doc = new jsPDF();
    let yPos = addPDFHeader(doc, 'Complaints Log', 'Recording and tracking complaints for learning');
    
    const columns = [
        'Date Received',
        'Complaint ID',
        'Complainant',
        'Nature of Complaint',
        'Staff Involved',
        'Investigation Date',
        'Resolution',
        'Follow-up Required',
        'Lessons Learned'
    ];
    
    const rows = Array(15).fill().map(() => Array(9).fill(''));
    
    doc.autoTable({
        head: [columns],
        body: rows,
        startY: yPos + 10,
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: [66, 139, 202] },
        columnStyles: {
            0: { cellWidth: 20 },
            1: { cellWidth: 20 },
            2: { cellWidth: 25 },
            3: { cellWidth: 35 },
            4: { cellWidth: 25 },
            5: { cellWidth: 20 },
            6: { cellWidth: 30 },
            7: { cellWidth: 20 },
            8: { cellWidth: 35 }
        }
    });
    
    addPDFFooter(doc);
    doc.save('complaints-log.pdf');
};

export const generateStaffSupervisionPDF = () => {
    const doc = new jsPDF();
    let yPos = addPDFHeader(doc, 'Staff Supervision Record', 'Documenting supervision sessions');
    
    yPos += 10;
    
    const supervisionFields = [
        { label: 'Staff Member:', type: 'line' },
        { label: 'Supervisor:', type: 'line' },
        { label: 'Date:', type: 'line' },
        { label: 'Supervision Type:', type: 'checkbox', options: ['☐ Regular  ☐ Ad-hoc  ☐ Disciplinary  ☐ Return to work'] },
        { label: 'Performance Review:', type: 'text' },
        { label: 'Training Needs Identified:', type: 'text' },
        { label: 'Wellbeing Discussion:', type: 'text' },
        { label: 'Goals Set:', type: 'text' },
        { label: 'Action Points:', type: 'text' },
        { label: 'Next Supervision Date:', type: 'line' },
        { label: 'Staff Signature:', type: 'line' },
        { label: 'Supervisor Signature:', type: 'line' }
    ];
    
    supervisionFields.forEach(field => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(field.label, 20, yPos);
        
        if (field.type === 'line') {
            doc.line(20 + doc.getTextWidth(field.label) + 5, yPos, 190, yPos);
            yPos += 15;
        } else if (field.type === 'checkbox') {
            yPos += 5;
            doc.setFont('helvetica', 'normal');
            doc.text(field.options[0], 30, yPos);
            yPos += 15;
        } else if (field.type === 'text') {
            yPos += 5;
            for (let i = 0; i < 4; i++) {
                doc.line(20, yPos, 190, yPos);
                yPos += 8;
            }
            yPos += 5;
        }
    });
    
    addPDFFooter(doc);
    doc.save('staff-supervision-record.pdf');
};

export const generateClinicalAuditPDF = () => {
    const doc = new jsPDF();
    let yPos = addPDFHeader(doc, 'Clinical Audit Template', 'Measuring performance against standards');
    
    yPos += 10;
    
    const auditSections = [
        { title: 'Audit Details', fields: [
            'Audit Title:',
            'Audit Lead:',
            'Date:',
            'Department/Service:',
            'Standard Being Audited:'
        ]},
        { title: 'Methodology', fields: [
            'Sample Size:',
            'Data Collection Period:',
            'Criteria Measured:'
        ]},
        { title: 'Results Summary', fields: [
            'Key Findings:',
            'Compliance Rate:',
            'Areas of Excellence:',
            'Areas for Improvement:'
        ]},
        { title: 'Action Plan', fields: [
            'Recommended Actions:',
            'Responsible Person:',
            'Target Completion Date:',
            'Re-audit Date:'
        ]}
    ];
    
    auditSections.forEach(section => {
        if (yPos > 240) {
            doc.addPage();
            yPos = 20;
        }
        
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text(section.title, 20, yPos);
        yPos += 10;
        
        section.fields.forEach(field => {
            if (yPos > 250) {
                doc.addPage();
                yPos = 20;
            }
            
            doc.setFontSize(11);
            doc.setFont('helvetica', 'bold');
            doc.text(field, 20, yPos);
            
            if (field.includes('Findings') || field.includes('Actions') || field.includes('Criteria')) {
                yPos += 5;
                for (let i = 0; i < 4; i++) {
                    doc.line(20, yPos, 190, yPos);
                    yPos += 8;
                }
                yPos += 5;
            } else {
                doc.line(20 + doc.getTextWidth(field) + 5, yPos, 190, yPos);
                yPos += 15;
            }
        });
        
        yPos += 10;
    });
    
    addPDFFooter(doc);
    doc.save('clinical-audit-template.pdf');
};

export const generateIncidentLogPDF = () => {
    const doc = new jsPDF();
    let yPos = addPDFHeader(doc, 'Incident Log Template', 'Recording incidents and near misses');
    
    const columns = [
        'Date/Time',
        'Incident ID',
        'Location',
        'Person(s) Involved',
        'Type of Incident',
        'Description',
        'Immediate Action',
        'Investigation Required',
        'Lessons Learned'
    ];
    
    const rows = Array(12).fill().map(() => Array(9).fill(''));
    
    doc.autoTable({
        head: [columns],
        body: rows,
        startY: yPos + 10,
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: [220, 53, 69] },
        columnStyles: {
            0: { cellWidth: 25 },
            1: { cellWidth: 20 },
            2: { cellWidth: 20 },
            3: { cellWidth: 25 },
            4: { cellWidth: 25 },
            5: { cellWidth: 35 },
            6: { cellWidth: 25 },
            7: { cellWidth: 20 },
            8: { cellWidth: 35 }
        }
    });
    
    addPDFFooter(doc);
    doc.save('incident-log.pdf');
};

export const generateTrainingTrackerPDF = () => {
    const doc = new jsPDF();
    let yPos = addPDFHeader(doc, 'Staff Training Tracker', 'Monitoring training and competencies');
    
    const columns = [
        'Staff Name',
        'Role',
        'Training Type',
        'Date Completed',
        'Expiry Date',
        'Trainer',
        'Competency Achieved',
        'Renewal Required',
        'Notes'
    ];
    
    const rows = Array(20).fill().map(() => Array(9).fill(''));
    
    doc.autoTable({
        head: [columns],
        body: rows,
        startY: yPos + 10,
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: [40, 167, 69] },
        columnStyles: {
            0: { cellWidth: 25 },
            1: { cellWidth: 20 },
            2: { cellWidth: 25 },
            3: { cellWidth: 20 },
            4: { cellWidth: 20 },
            5: { cellWidth: 20 },
            6: { cellWidth: 20 },
            7: { cellWidth: 20 },
            8: { cellWidth: 30 }
        }
    });
    
    addPDFFooter(doc);
    doc.save('training-tracker.pdf');
};

export const generatePatientSurveyTemplatePDF = () => {
    const doc = new jsPDF();
    let yPos = addPDFHeader(doc, 'Patient Experience Survey Template', 'Structured feedback collection');
    
    yPos += 10;
    
    const surveyQuestions = [
        { question: '1. How would you rate your overall experience?', type: 'rating' },
        { question: '2. Were you treated with dignity and respect?', type: 'yesno' },
        { question: '3. Did staff explain things in a way you could understand?', type: 'yesno' },
        { question: '4. Were you involved in decisions about your care?', type: 'yesno' },
        { question: '5. Did you feel safe during your care?', type: 'yesno' },
        { question: '6. How clean was the environment?', type: 'rating' },
        { question: '7. What did we do well?', type: 'text' },
        { question: '8. What could we improve?', type: 'text' },
        { question: '9. Would you recommend us to others?', type: 'yesno' },
        { question: '10. Any additional comments?', type: 'text' }
    ];
    
    surveyQuestions.forEach(item => {
        if (yPos > 240) {
            doc.addPage();
            yPos = 20;
        }
        
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(item.question, 20, yPos);
        yPos += 8;
        
        if (item.type === 'rating') {
            doc.setFont('helvetica', 'normal');
            doc.text('☐ Excellent  ☐ Very Good  ☐ Good  ☐ Fair  ☐ Poor', 25, yPos);
            yPos += 15;
        } else if (item.type === 'yesno') {
            doc.setFont('helvetica', 'normal');
            doc.text('☐ Yes  ☐ No  ☐ Not Applicable', 25, yPos);
            yPos += 15;
        } else if (item.type === 'text') {
            for (let i = 0; i < 3; i++) {
                doc.line(20, yPos, 190, yPos);
                yPos += 8;
            }
            yPos += 10;
        }
    });
    
    addPDFFooter(doc);
    doc.save('patient-survey-template.pdf');
};

export const generateMeetingMinutesPDF = () => {
    const doc = new jsPDF();
    let yPos = addPDFHeader(doc, 'Meeting Minutes Template', 'Recording discussions and action points');
    
    yPos += 10;
    
    const meetingFields = [
        { label: 'Meeting Title:', type: 'line' },
        { label: 'Date:', type: 'line' },
        { label: 'Time:', type: 'line' },
        { label: 'Location:', type: 'line' },
        { label: 'Chair:', type: 'line' },
        { label: 'Attendees:', type: 'text' },
        { label: 'Apologies:', type: 'line' },
        { label: 'Agenda Items Discussed:', type: 'text' },
        { label: 'Key Decisions Made:', type: 'text' },
        { label: 'Action Points:', type: 'text' },
        { label: 'Next Meeting Date:', type: 'line' }
    ];
    
    meetingFields.forEach(field => {
        if (yPos > 250) {
            doc.addPage();
            yPos = 20;
        }
        
        doc.setFontSize(11);
        doc.setFont('helvetica', 'bold');
        doc.text(field.label, 20, yPos);
        
        if (field.type === 'line') {
            doc.line(20 + doc.getTextWidth(field.label) + 5, yPos, 190, yPos);
            yPos += 15;
        } else if (field.type === 'text') {
            yPos += 5;
            const lines = field.label.includes('Action') ? 6 : 4;
            for (let i = 0; i < lines; i++) {
                doc.line(20, yPos, 190, yPos);
                yPos += 8;
            }
            yPos += 10;
        }
    });
    
    // Action Points Table
    if (yPos > 200) {
        doc.addPage();
        yPos = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Action Points Summary', 20, yPos);
    yPos += 10;
    
    const actionColumns = ['Action', 'Responsible Person', 'Due Date', 'Status'];
    const actionRows = Array(8).fill().map(() => Array(4).fill(''));
    
    doc.autoTable({
        head: [actionColumns],
        body: actionRows,
        startY: yPos,
        styles: { fontSize: 10, cellPadding: 4 },
        headStyles: { fillColor: [108, 117, 125] }
    });
    
    addPDFFooter(doc);
    doc.save('meeting-minutes-template.pdf');
};

export const generateObservationChecklistPDF = () => {
    const doc = new jsPDF();
    let yPos = addPDFHeader(doc, 'Care Observation Checklist', 'Structured observation of care practices');
    
    yPos += 10;
    
    const observationSections = [
        {
            title: 'Observation Details',
            items: [
                'Date/Time:',
                'Observer:',
                'Location:',
                'Staff Observed:',
                'Type of Care Activity:'
            ]
        },
        {
            title: 'Communication & Interaction',
            items: [
                '☐ Staff introduced themselves',
                '☐ Explained procedures clearly',
                '☐ Listened to patient concerns',
                '☐ Maintained dignity and respect',
                '☐ Appropriate tone and manner'
            ]
        },
        {
            title: 'Safety & Infection Control',
            items: [
                '☐ Hand hygiene performed',
                '☐ PPE used appropriately',
                '☐ Environment clean and safe',
                '☐ Equipment properly maintained',
                '☐ Risk assessments followed'
            ]
        },
        {
            title: 'Person-Centered Care',
            items: [
                '☐ Individual preferences respected',
                '☐ Privacy maintained',
                '☐ Consent obtained',
                '☐ Cultural needs considered',
                '☐ Family/carers involved appropriately'
            ]
        }
    ];
    
    observationSections.forEach(section => {
        if (yPos > 220) {
            doc.addPage();
            yPos = 20;
        }
        
        doc.setFontSize(12);
        doc.setFont('helvetica', 'bold');
        doc.text(section.title, 20, yPos);
        yPos += 10;
        
        section.items.forEach(item => {
            if (yPos > 270) {
                doc.addPage();
                yPos = 20;
            }
            
            doc.setFontSize(10);
            doc.setFont('helvetica', 'normal');
            
            if (item.includes(':')) {
                doc.setFont('helvetica', 'bold');
                doc.text(item, 25, yPos);
                doc.line(25 + doc.getTextWidth(item) + 5, yPos, 190, yPos);
            } else {
                doc.text(item, 25, yPos);
            }
            yPos += 8;
        });
        
        yPos += 10;
    });
    
    // Comments section
    if (yPos > 200) {
        doc.addPage();
        yPos = 20;
    }
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Additional Comments:', 20, yPos);
    yPos += 10;
    
    for (let i = 0; i < 6; i++) {
        doc.line(20, yPos, 190, yPos);
        yPos += 10;
    }
    
    addPDFFooter(doc);
    doc.save('observation-checklist.pdf');
};

export const generateSafeguardingLogPDF = () => {
    const doc = new jsPDF();
    let yPos = addPDFHeader(doc, 'Safeguarding Concerns Log', 'Recording and managing safeguarding concerns');
    
    const columns = [
        'Date Raised',
        'Concern ID',
        'Person at Risk',
        'Type of Concern',
        'Reported By',
        'Action Taken',
        'Referral Made',
        'Outcome',
        'Review Date'
    ];
    
    const rows = Array(10).fill().map(() => Array(9).fill(''));
    
    doc.autoTable({
        head: [columns],
        body: rows,
        startY: yPos + 10,
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: [220, 53, 69] },
        columnStyles: {
            0: { cellWidth: 20 },
            1: { cellWidth: 20 },
            2: { cellWidth: 25 },
            3: { cellWidth: 25 },
            4: { cellWidth: 20 },
            5: { cellWidth: 30 },
            6: { cellWidth: 20 },
            7: { cellWidth: 25 },
            8: { cellWidth: 20 }
        }
    });
    
    // Add confidentiality notice
    const finalY = doc.lastAutoTable.finalY + 20;
    doc.setFontSize(10);
    doc.setFont('helvetica', 'bold');
    doc.text('CONFIDENTIAL DOCUMENT', 20, finalY);
    doc.setFont('helvetica', 'normal');
    doc.text('This document contains sensitive information and must be stored securely.', 20, finalY + 10);
    doc.text('Access should be limited to authorized personnel only.', 20, finalY + 20);
    
    addPDFFooter(doc);
    doc.save('safeguarding-log.pdf');
};

export const generateRiskRegisterPDF = () => {
    const doc = new jsPDF();
    let yPos = addPDFHeader(doc, 'Service Risk Register', 'Identifying and managing service risks');
    
    const columns = [
        'Risk ID',
        'Risk Description',
        'Category',
        'Likelihood',
        'Impact',
        'Risk Score',
        'Mitigation Actions',
        'Owner',
        'Review Date'
    ];
    
    const rows = Array(12).fill().map(() => Array(9).fill(''));
    
    doc.autoTable({
        head: [columns],
        body: rows,
        startY: yPos + 10,
        styles: { fontSize: 8, cellPadding: 3 },
        headStyles: { fillColor: [255, 193, 7] },
        columnStyles: {
            0: { cellWidth: 15 },
            1: { cellWidth: 40 },
            2: { cellWidth: 20 },
            3: { cellWidth: 15 },
            4: { cellWidth: 15 },
            5: { cellWidth: 15 },
            6: { cellWidth: 35 },
            7: { cellWidth: 20 },
            8: { cellWidth: 20 }
        }
    });
    
    // Add risk scoring guide
    const finalY = doc.lastAutoTable.finalY + 20;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('Risk Scoring Guide', 20, finalY);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Likelihood: 1=Very Low, 2=Low, 3=Medium, 4=High, 5=Very High', 20, finalY + 15);
    doc.text('Impact: 1=Insignificant, 2=Minor, 3=Moderate, 4=Major, 5=Catastrophic', 20, finalY + 25);
    doc.text('Risk Score = Likelihood × Impact', 20, finalY + 35);
    
    addPDFFooter(doc);
    doc.save('risk-register.pdf');
};