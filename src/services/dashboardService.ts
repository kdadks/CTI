import { 
  Trial, 
  Site, 
  TrialSiteAssociation, 
  DashboardStats,
  CreateTrialRequest,
  CreateSiteRequest,
  UpdateTrialRequest,
  UpdateSiteRequest,
  Investigator,
  InvestigatorSiteAssociation,
  CreateInvestigatorRequest,
  UpdateInvestigatorRequest,
  InvestigatorCertification,
  InvestigatorTraining,
  TrainingRequest,
  CreateTrainingRequestData,
  AssessmentQuestion,
  TrainingAttempt,
  ProtocolReview,
  ProtocolReviewResponse,
  CreateProtocolReviewData,
  ProtocolReviewQuestion,
  Notification
} from '../types/dashboard';

// Mock data storage
let trials: Trial[] = [
  {
    id: '1',
    title: 'Phase III Study of Immunotherapy for Advanced Lung Cancer',
    protocol: 'CTI-LUNG-2024-001',
    description: 'A randomized, double-blind, placebo-controlled study evaluating the efficacy and safety of novel immunotherapy in patients with advanced non-small cell lung cancer.',
    phase: 'Phase III',
    status: 'Recruiting',
    cancerType: 'Lung Cancer',
    principalInvestigator: 'Dr. Sarah Johnson',
    sponsor: 'Cancer Trials Ireland',
    studyDesign: 'Randomized Controlled Trial',
    primaryEndpoint: 'Overall Survival',
    secondaryEndpoints: ['Progression-free Survival', 'Quality of Life', 'Safety Profile'],
    inclusionCriteria: [
      'Age ≥ 18 years',
      'Histologically confirmed NSCLC',
      'Stage IIIB or IV disease',
      'ECOG performance status 0-2'
    ],
    exclusionCriteria: [
      'Prior immunotherapy treatment',
      'Active autoimmune disease',
      'Pregnancy or nursing'
    ],
    targetPatientCount: 300,
    currentEnrolledCount: 187,
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=400&q=80',
    startDate: new Date('2024-01-15'),
    expectedEndDate: new Date('2026-12-31'),
    sites: ['1', '2', '3'],
    estimatedDuration: '36 months',
    budget: 2500000,
    documents: [
      {
        id: 'd1',
        name: 'Study Protocol v2.1',
        type: 'Protocol',
        url: '/documents/protocol-v2.1.pdf',
        uploadedAt: new Date('2024-01-10'),
        uploadedBy: 'Dr. Sarah Johnson'
      }
    ],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-08-15')
  },
  {
    id: '2',
    title: 'Phase II Breast Cancer Targeted Therapy Study',
    protocol: 'CTI-BREAST-2024-002',
    description: 'Evaluating a novel targeted therapy in HER2-positive metastatic breast cancer patients.',
    phase: 'Phase II',
    status: 'Active',
    cancerType: 'Breast Cancer',
    principalInvestigator: 'Dr. Emma Walsh',
    sponsor: 'BioPharm Inc.',
    studyDesign: 'Single-arm, Open-label',
    primaryEndpoint: 'Objective Response Rate',
    secondaryEndpoints: ['Duration of Response', 'Time to Progression', 'Overall Survival'],
    inclusionCriteria: [
      'HER2-positive breast cancer',
      'Metastatic disease',
      'Prior trastuzumab treatment',
      'Adequate organ function'
    ],
    exclusionCriteria: [
      'Brain metastases',
      'Concurrent malignancy',
      'Severe cardiac dysfunction'
    ],
    targetPatientCount: 120,
    currentEnrolledCount: 89,
    startDate: new Date('2024-03-01'),
    expectedEndDate: new Date('2025-09-30'),
    sites: ['1', '4'],
    estimatedDuration: '18 months',
    budget: 1800000,
    documents: [],
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-08-20')
  },
  {
    id: '3',
    title: 'Phase I Colorectal Cancer CAR-T Cell Therapy',
    protocol: 'CTI-CRC-2024-003',
    description: 'First-in-human study of CAR-T cell therapy for treatment-resistant colorectal cancer.',
    phase: 'Phase I',
    status: 'Planning',
    cancerType: 'Colorectal Cancer',
    principalInvestigator: 'Dr. Michael O\'Brien',
    sponsor: 'Advanced Cell Therapies Ltd.',
    studyDesign: 'Dose Escalation',
    primaryEndpoint: 'Maximum Tolerated Dose',
    secondaryEndpoints: ['Safety Profile', 'Preliminary Efficacy', 'Pharmacokinetics'],
    inclusionCriteria: [
      'Metastatic colorectal cancer',
      'Refractory to standard therapy',
      'Life expectancy > 12 weeks',
      'Adequate performance status'
    ],
    exclusionCriteria: [
      'Active CNS metastases',
      'Severe comorbidities',
      'Recent investigational therapy'
    ],
    targetPatientCount: 24,
    currentEnrolledCount: 0,
    startDate: new Date('2024-11-01'),
    expectedEndDate: new Date('2025-11-30'),
    sites: ['2'],
    estimatedDuration: '12 months',
    budget: 3200000,
    documents: [],
    createdAt: new Date('2024-08-01'),
    updatedAt: new Date('2024-08-25')
  }
];

let sites: Site[] = [
  {
    id: '1',
    name: 'St. James\'s Hospital Cancer Research Centre',
    location: 'Dublin',
    address: 'James\'s Street, Dublin 8, Ireland',
    contactPerson: 'Dr. Sarah Johnson',
    contactEmail: 'dr.johnson@stjames.ie',
    contactPhone: '+353-1-410-3000',
    isActive: true,
    capabilities: ['Phase I', 'Phase II', 'Phase III', 'Immunotherapy', 'Targeted Therapy'],
    maxPatientCapacity: 150,
    currentPatientCount: 89,
    certifications: ['GCP', 'ISO 13485', 'FDA Inspection Ready'],
    createdAt: new Date('2020-01-15'),
    updatedAt: new Date('2024-08-15')
  },
  {
    id: '2',
    name: 'Cork University Hospital Oncology Unit',
    location: 'Cork',
    address: 'Wilton, Cork, Ireland',
    contactPerson: 'Dr. Michael O\'Brien',
    contactEmail: 'michael.obrien@cuh.ie',
    contactPhone: '+353-21-492-2000',
    isActive: true,
    capabilities: ['Phase I', 'Phase II', 'Cell Therapy', 'Genomics'],
    maxPatientCapacity: 100,
    currentPatientCount: 67,
    certifications: ['GCP', 'JACIE Accredited'],
    createdAt: new Date('2019-06-20'),
    updatedAt: new Date('2024-08-10')
  },
  {
    id: '3',
    name: 'University Hospital Galway Cancer Centre',
    location: 'Galway',
    address: 'Newcastle Road, Galway, Ireland',
    contactPerson: 'Dr. Emma Walsh',
    contactEmail: 'emma.walsh@hse.ie',
    contactPhone: '+353-91-524-222',
    isActive: true,
    capabilities: ['Phase II', 'Phase III', 'Surgical Oncology'],
    maxPatientCapacity: 75,
    currentPatientCount: 43,
    certifications: ['GCP', 'OECI Accredited'],
    createdAt: new Date('2021-03-10'),
    updatedAt: new Date('2024-08-05')
  },
  {
    id: '4',
    name: 'Beaumont Hospital Oncology Research',
    location: 'Dublin',
    address: 'Beaumont Road, Dublin 9, Ireland',
    contactPerson: 'Dr. James Murphy',
    contactEmail: 'james.murphy@beaumont.ie',
    contactPhone: '+353-1-809-3000',
    isActive: false,
    capabilities: ['Phase II', 'Breast Cancer', 'Hematology'],
    maxPatientCapacity: 80,
    currentPatientCount: 0,
    certifications: ['GCP'],
    createdAt: new Date('2022-01-25'),
    updatedAt: new Date('2024-07-30')
  }
];

let trialSiteAssociations: TrialSiteAssociation[] = [
  {
    trialId: '1',
    siteId: '1',
    status: 'Active',
    patientTarget: 120,
    patientEnrolled: 89,
    startDate: new Date('2024-01-15'),
    principalInvestigator: 'Dr. Sarah Johnson',
    coordinators: ['Ms. Mary Kelly', 'Mr. John Smith'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-08-15')
  },
  {
    trialId: '1',
    siteId: '2',
    status: 'Active',
    patientTarget: 100,
    patientEnrolled: 67,
    startDate: new Date('2024-02-01'),
    principalInvestigator: 'Dr. Michael O\'Brien',
    coordinators: ['Ms. Lisa Brown'],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-08-10')
  },
  {
    trialId: '1',
    siteId: '3',
    status: 'Active',
    patientTarget: 80,
    patientEnrolled: 31,
    startDate: new Date('2024-03-01'),
    principalInvestigator: 'Dr. Emma Walsh',
    coordinators: ['Ms. Anne O\'Connor'],
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-08-05')
  },
  {
    trialId: '2',
    siteId: '1',
    status: 'Active',
    patientTarget: 80,
    patientEnrolled: 54,
    startDate: new Date('2024-03-01'),
    principalInvestigator: 'Dr. Sarah Johnson',
    coordinators: ['Ms. Mary Kelly'],
    createdAt: new Date('2024-02-20'),
    updatedAt: new Date('2024-08-15')
  },
  {
    trialId: '2',
    siteId: '4',
    status: 'Suspended',
    patientTarget: 40,
    patientEnrolled: 35,
    startDate: new Date('2024-04-01'),
    principalInvestigator: 'Dr. James Murphy',
    coordinators: ['Ms. Claire Davis'],
    notes: 'Site temporarily suspended due to staffing changes',
    createdAt: new Date('2024-03-15'),
    updatedAt: new Date('2024-07-30')
  }
];

let investigators: Investigator[] = [
  {
    id: 'inv1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    title: 'Dr.',
    email: 'dr.johnson@stjames.ie',
    phone: '+353-1-410-3001',
    medicalLicenseNumber: 'IMC-12345',
    specializations: ['Medical Oncology', 'Lung Cancer', 'Immunotherapy'],
    experience: '15 years',
    affiliatedSites: ['1'],
    certifications: [
      {
        id: 'cert1',
        name: 'Good Clinical Practice (GCP)',
        issuingOrganization: 'ICH-GCP',
        issueDate: new Date('2023-01-15'),
        expiryDate: new Date('2026-01-15'),
        certificateNumber: 'GCP-2023-001',
        status: 'Active'
      },
      {
        id: 'cert2',
        name: 'Clinical Research Coordinator',
        issuingOrganization: 'ACRP',
        issueDate: new Date('2022-06-10'),
        expiryDate: new Date('2025-06-10'),
        certificateNumber: 'CRC-2022-045',
        status: 'Active'
      }
    ],
    training: [
      {
        id: 'train1',
        courseName: 'Protocol-Specific Training - CTI-LUNG-2024-001',
        trainingType: 'Protocol_Specific',
        completionDate: new Date('2024-01-05'),
        status: 'Completed',
        provider: 'Cancer Trials Ireland',
        certificateUrl: '/certificates/protocol-training-001.pdf'
      },
      {
        id: 'train2',
        courseName: 'Immunotherapy Safety Training',
        trainingType: 'Safety',
        completionDate: new Date('2023-11-20'),
        expiryDate: new Date('2025-11-20'),
        status: 'Completed',
        provider: 'Medical Education Institute'
      },
      {
        id: 'train7',
        courseName: 'GCP Refresher Training 2024',
        trainingType: 'GCP',
        status: 'Pending',
        provider: 'ICH-GCP Training Institute'
      },
      {
        id: 'train8',
        courseName: 'Advanced Lung Cancer Protocols',
        trainingType: 'Protocol_Specific',
        status: 'Pending',
        provider: 'Oncology Research Network'
      },
      {
        id: 'train9',
        courseName: 'Patient Safety in Phase II Trials',
        trainingType: 'Safety',
        status: 'Pending',
        provider: 'Clinical Safety Institute'
      },
      {
        id: 'train10',
        courseName: 'Regulatory Updates 2024 - FDA Guidelines',
        trainingType: 'Regulatory',
        status: 'Pending',
        provider: 'Regulatory Excellence Academy'
      }
    ],
    cv: '/documents/cv-sarah-johnson.pdf',
    isActive: true,
    notes: 'Principal Investigator with extensive experience in lung cancer trials.',
    createdAt: new Date('2020-01-15'),
    updatedAt: new Date('2024-08-15')
  },
  {
    id: 'inv2',
    firstName: 'Michael',
    lastName: 'O\'Brien',
    title: 'Dr.',
    email: 'michael.obrien@cuh.ie',
    phone: '+353-21-492-2001',
    medicalLicenseNumber: 'IMC-67890',
    specializations: ['Hematology-Oncology', 'Cell Therapy', 'Phase I Trials'],
    experience: '12 years',
    affiliatedSites: ['2'],
    certifications: [
      {
        id: 'cert3',
        name: 'Good Clinical Practice (GCP)',
        issuingOrganization: 'ICH-GCP',
        issueDate: new Date('2023-03-20'),
        expiryDate: new Date('2026-03-20'),
        certificateNumber: 'GCP-2023-002',
        status: 'Active'
      }
    ],
    training: [
      {
        id: 'train3',
        courseName: 'CAR-T Cell Therapy Training',
        trainingType: 'Other',
        completionDate: new Date('2024-02-15'),
        status: 'Completed',
        provider: 'Advanced Cell Therapies Ltd.'
      },
      {
        id: 'train4',
        courseName: 'Phase I Trial Management',
        trainingType: 'Regulatory',
        status: 'Pending',
        provider: 'Clinical Research Institute'
      }
    ],
    isActive: true,
    notes: 'Specialist in early-phase trials and cell therapy research.',
    createdAt: new Date('2019-06-20'),
    updatedAt: new Date('2024-08-10')
  },
  {
    id: 'inv3',
    firstName: 'Emma',
    lastName: 'Walsh',
    title: 'Dr.',
    email: 'emma.walsh@hse.ie',
    phone: '+353-91-524-223',
    medicalLicenseNumber: 'IMC-11223',
    specializations: ['Breast Cancer', 'Surgical Oncology', 'Targeted Therapy'],
    experience: '10 years',
    affiliatedSites: ['3'],
    certifications: [
      {
        id: 'cert4',
        name: 'Good Clinical Practice (GCP)',
        issuingOrganization: 'ICH-GCP',
        issueDate: new Date('2022-12-10'),
        expiryDate: new Date('2025-12-10'),
        certificateNumber: 'GCP-2022-003',
        status: 'Active'
      },
      {
        id: 'cert5',
        name: 'Surgical Oncology Certification',
        issuingOrganization: 'Royal College of Surgeons',
        issueDate: new Date('2020-08-15'),
        certificateNumber: 'SOC-2020-015',
        status: 'Active'
      }
    ],
    training: [
      {
        id: 'train5',
        courseName: 'Breast Cancer Protocol Training',
        trainingType: 'Protocol_Specific',
        completionDate: new Date('2024-02-28'),
        status: 'Completed',
        provider: 'BioPharm Inc.'
      },
      {
        id: 'train6',
        courseName: 'FDA Regulatory Update 2024',
        trainingType: 'Regulatory',
        status: 'In_Progress',
        provider: 'Regulatory Affairs Institute'
      }
    ],
    isActive: true,
    createdAt: new Date('2021-03-10'),
    updatedAt: new Date('2024-08-05')
  }
];

let investigatorSiteAssociations: InvestigatorSiteAssociation[] = [
  {
    investigatorId: 'inv1',
    siteId: '1',
    role: 'Principal_Investigator',
    startDate: new Date('2020-01-15'),
    isActive: true,
    trials: ['1', '2'],
    permissions: ['patient_enrollment', 'protocol_deviation', 'safety_reporting'],
    createdAt: new Date('2020-01-15'),
    updatedAt: new Date('2024-08-15')
  },
  {
    investigatorId: 'inv2',
    siteId: '2',
    role: 'Principal_Investigator',
    startDate: new Date('2019-06-20'),
    isActive: true,
    trials: ['1', '3'],
    permissions: ['patient_enrollment', 'protocol_deviation', 'safety_reporting'],
    createdAt: new Date('2019-06-20'),
    updatedAt: new Date('2024-08-10')
  },
  {
    investigatorId: 'inv3',
    siteId: '3',
    role: 'Principal_Investigator',
    startDate: new Date('2021-03-10'),
    isActive: true,
    trials: ['1'],
    permissions: ['patient_enrollment', 'safety_reporting'],
    createdAt: new Date('2021-03-10'),
    updatedAt: new Date('2024-08-05')
  }
];

let trainingRequests: TrainingRequest[] = [
  {
    id: 'tr1',
    investigatorId: 'inv2',
    investigatorName: 'Dr. Michael O\'Brien',
    courseName: 'Phase I Trial Management',
    trainingType: 'Regulatory',
    description: 'Comprehensive training on Phase I trial protocols, safety monitoring, and regulatory compliance requirements.',
    videoUrl: 'https://example.com/training/phase1-management.mp4',
    documentUrls: [
      '/documents/phase1-guidelines.pdf',
      '/documents/safety-protocols.pdf'
    ],
    assessmentQuestions: [
      {
        id: 'q1',
        question: 'What is the primary objective of Phase I clinical trials?',
        options: [
          'To determine efficacy compared to standard treatment',
          'To establish maximum tolerated dose and evaluate safety',
          'To compare two different treatment approaches',
          'To evaluate quality of life outcomes'
        ],
        correctAnswer: 1,
        explanation: 'Phase I trials primarily focus on determining the maximum tolerated dose and evaluating the safety profile of new treatments.'
      },
      {
        id: 'q2',
        question: 'How often should safety data be reviewed in Phase I trials?',
        options: [
          'Monthly',
          'After every patient cohort',
          'Only at the end of the study',
          'Quarterly'
        ],
        correctAnswer: 1,
        explanation: 'Safety data should be reviewed after each patient cohort to ensure patient safety and determine dose escalation decisions.'
      },
      {
        id: 'q3',
        question: 'What is a dose-limiting toxicity (DLT)?',
        options: [
          'Any adverse event that occurs during treatment',
          'A severe adverse event that prevents further dose escalation',
          'An adverse event that requires hospitalization',
          'Any Grade 2 or higher toxicity'
        ],
        correctAnswer: 1,
        explanation: 'A DLT is a severe adverse event that prevents further dose escalation and helps determine the maximum tolerated dose.'
      }
    ],
    dueDate: new Date('2024-10-15'),
    status: 'Sent',
    sentBy: 'pm1',
    sentAt: new Date('2024-09-01'),
    passingScore: 80,
    attempts: [],
    notes: 'This training is required before participating in the Phase I colorectal cancer trial.'
  },
  {
    id: 'tr2',
    investigatorId: 'inv3',
    investigatorName: 'Dr. Emma Walsh',
    courseName: 'FDA Regulatory Update 2024',
    trainingType: 'Regulatory',
    description: 'Latest updates on FDA regulations for clinical trials, including new guidance documents and reporting requirements.',
    videoUrl: 'https://example.com/training/fda-updates-2024.mp4',
    documentUrls: [
      '/documents/fda-guidance-2024.pdf',
      '/documents/regulatory-checklist.pdf'
    ],
    assessmentQuestions: [
      {
        id: 'q4',
        question: 'What is the new requirement for adverse event reporting in 2024?',
        options: [
          'Report within 48 hours',
          'Report within 24 hours for serious events',
          'Report within 72 hours',
          'No change from previous requirements'
        ],
        correctAnswer: 1,
        explanation: 'The 2024 FDA update requires serious adverse events to be reported within 24 hours.'
      },
      {
        id: 'q5',
        question: 'Which document must be updated annually for ongoing trials?',
        options: [
          'Informed Consent Form',
          'Investigator Brochure',
          'Annual Safety Report',
          'All of the above'
        ],
        correctAnswer: 3,
        explanation: 'All these documents require annual updates to maintain regulatory compliance.'
      }
    ],
    dueDate: new Date('2024-09-30'),
    status: 'In_Progress',
    sentBy: 'pm1',
    sentAt: new Date('2024-08-15'),
    startedAt: new Date('2024-08-20'),
    passingScore: 75,
    attempts: [
      {
        id: 'att1',
        attemptNumber: 1,
        startedAt: new Date('2024-08-20'),
        answers: [
          { questionId: 'q4', selectedOption: 0 },
          { questionId: 'q5', selectedOption: 2 }
        ],
        score: 50,
        passed: false
      }
    ]
  },
  {
    id: 'tr3',
    investigatorId: 'inv1',
    investigatorName: 'Dr. Sarah Johnson',
    courseName: 'GCP Refresher Training 2024',
    trainingType: 'GCP',
    description: 'Updated Good Clinical Practice guidelines and regulations for 2024. This comprehensive course covers recent changes in GCP standards, regulatory requirements, and best practices for clinical research.',
    videoUrl: 'https://example.com/training/gcp-refresher-2024.mp4',
    documentUrls: [
      '/documents/gcp-guidelines-2024.pdf',
      '/documents/ich-gcp-updates.pdf'
    ],
    assessmentQuestions: [
      {
        id: 'q6',
        question: 'What is the primary responsibility of an investigator under GCP guidelines?',
        options: [
          'To recruit as many patients as possible',
          'To ensure patient safety and data integrity',
          'To complete the study within budget',
          'To publish results quickly'
        ],
        correctAnswer: 1,
        explanation: 'The primary responsibility of an investigator under GCP is to ensure patient safety and maintain data integrity throughout the study.'
      },
      {
        id: 'q7',
        question: 'How often should serious adverse events be reported to sponsors?',
        options: [
          'Within 24 hours',
          'Within 48 hours',
          'Within 72 hours',
          'Within 1 week'
        ],
        correctAnswer: 0,
        explanation: 'Serious adverse events must be reported to sponsors within 24 hours of becoming aware of the event.'
      }
    ],
    dueDate: new Date('2024-12-15'),
    status: 'Sent',
    sentBy: 'pm1',
    sentAt: new Date('2024-09-09'),
    passingScore: 85,
    attempts: [],
    notes: 'Mandatory GCP refresher training for all active investigators.'
  },
  {
    id: 'tr4',
    investigatorId: 'inv1',
    investigatorName: 'Dr. Sarah Johnson',
    courseName: 'Advanced Lung Cancer Protocols',
    trainingType: 'Protocol_Specific',
    description: 'Training request for: Advanced Lung Cancer Protocols\n\nProvider: Oncology Research Network\n\nThis training covers the latest protocols and treatment approaches for advanced lung cancer clinical trials.',
    videoUrl: 'https://example.com/training/lung-cancer-protocols.mp4',
    documentUrls: [
      '/documents/lung-cancer-protocols.pdf'
    ],
    assessmentQuestions: [
      {
        id: 'q8',
        question: 'What is the primary objective of Advanced Lung Cancer Protocols?',
        options: [
          'To improve survival rates',
          'To reduce treatment costs',
          'To standardize care protocols',
          'To evaluate new therapeutic approaches'
        ],
        correctAnswer: 3,
        explanation: 'Advanced lung cancer protocols primarily aim to evaluate new therapeutic approaches and treatment modalities.'
      }
    ],
    dueDate: new Date('2024-11-30'),
    status: 'Sent',
    sentBy: 'pm1',
    sentAt: new Date('2024-09-09'),
    passingScore: 80,
    attempts: [],
    notes: 'Pre-existing training requirement from Oncology Research Network'
  }
];

// Protocol Reviews mock data
let protocolReviews: ProtocolReview[] = [
  {
    id: 'pr1',
    trialId: '1',
    trialTitle: 'Phase III Study of Immunotherapy for Advanced Lung Cancer',
    protocol: 'CTI-LUNG-2024-001',
    title: 'Protocol Review for Advanced Lung Cancer Study',
    description: 'Review of the updated protocol for the Phase III immunotherapy study. Please review the changes in patient inclusion criteria and safety monitoring procedures.',
    questions: [
      {
        id: 'prq1',
        question: 'Do you agree with the updated inclusion criteria for advanced NSCLC patients?',
        options: [
          'Strongly agree - criteria are appropriate',
          'Agree with minor concerns',
          'Disagree - criteria too restrictive',
          'Strongly disagree - major concerns'
        ]
      },
      {
        id: 'prq2',
        question: 'How do you assess the proposed safety monitoring frequency?',
        options: [
          'Appropriate - no changes needed',
          'Too frequent - would burden patients',
          'Too infrequent - safety concerns',
          'Needs modification for specific patient groups'
        ]
      },
      {
        id: 'prq3',
        question: 'Are the biomarker requirements clearly defined and feasible?',
        options: [
          'Yes - clear and feasible',
          'Mostly clear with minor questions',
          'Unclear - needs clarification',
          'Not feasible with current resources'
        ]
      }
    ],
    createdBy: 'pm1',
    createdByName: 'Project Manager',
    createdAt: new Date('2024-09-09'),
    status: 'Completed',
    dueDate: new Date('2024-09-25'),
    assignedProfessionals: ['inv1'],
    responses: [
      {
        id: 'prr1',
        protocolReviewId: 'pr1',
        professionalId: 'inv1',
        professionalName: 'Dr. Sarah Johnson',
        answers: [
          {
            questionId: 'prq1',
            selectedOption: 0,
            notes: 'The updated inclusion criteria are well-defined and appropriate for the target patient population.'
          },
          {
            questionId: 'prq2',
            selectedOption: 0,
            notes: 'The monitoring frequency aligns with standard protocols and ensures patient safety.'
          },
          {
            questionId: 'prq3',
            selectedOption: 0,
            notes: 'All biomarker requirements are clearly specified and feasible with current laboratory capabilities.'
          }
        ],
        status: 'Completed',
        startedAt: new Date('2024-09-10'),
        completedAt: new Date('2024-09-12'),
        notes: 'Overall, the protocol updates are comprehensive and well-structured. The changes enhance both patient safety and study integrity. I recommend proceeding with the implementation as proposed.'
      }
    ]
  }
];

// Notifications mock data
let notifications: Notification[] = [
  // Project Manager notifications
  {
    id: 'n1',
    userId: 'pm1',
    type: 'task',
    category: 'protocol_review',
    title: 'Protocol Review Completed',
    message: 'Dr. Sarah Johnson completed the protocol review for CTI-LUNG-2024-001',
    isRead: false,
    isImportant: true,
    actionUrl: '/dashboard/protocol-reviews',
    actionLabel: 'View Response',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    metadata: {
      protocolReviewId: 'pr1',
      trialId: '1',
      professionalId: 'inv1'
    }
  },
  {
    id: 'n2',
    userId: 'pm1',
    type: 'activity',
    category: 'trial',
    title: 'New Patient Enrolled',
    message: '3 new patients enrolled in Phase III Lung Cancer trial today',
    isRead: false,
    isImportant: false,
    actionUrl: '/dashboard/trials/1',
    actionLabel: 'View Trial',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    metadata: {
      trialId: '1',
      enrollmentCount: 3
    }
  },
  {
    id: 'n3',
    userId: 'pm1',
    type: 'alert',
    category: 'training',
    title: 'Training Request Overdue',
    message: 'GCP Refresher Training for Dr. Michael O\'Brien is overdue',
    isRead: false,
    isImportant: true,
    actionUrl: '/dashboard/investigators',
    actionLabel: 'View Training',
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // Expires in 24 hours
    metadata: {
      trainingRequestId: 'tr2',
      investigatorId: 'inv2'
    }
  },
  {
    id: 'n4',
    userId: 'pm1',
    type: 'reminder',
    category: 'site',
    title: 'Site Inspection Due',
    message: 'Cork University Hospital inspection scheduled for next week',
    isRead: true,
    isImportant: false,
    actionUrl: '/dashboard/sites',
    actionLabel: 'View Site',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
    metadata: {
      siteId: '2'
    }
  },

  // Professional notifications (for inv1 - Dr. Sarah Johnson)
  {
    id: 'n5',
    userId: 'inv1',
    type: 'task',
    category: 'protocol_review',
    title: 'New Protocol Review Assigned',
    message: 'You have been assigned a protocol review for Advanced Lung Cancer Study',
    isRead: false,
    isImportant: true,
    actionUrl: '/professional-portal',
    actionLabel: 'Start Review',
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
    metadata: {
      protocolReviewId: 'pr1',
      trialId: '1'
    }
  },
  {
    id: 'n6',
    userId: 'inv1',
    type: 'activity',
    category: 'training',
    title: 'Training Completed',
    message: 'You successfully completed Protocol-Specific Training with 95% score',
    isRead: false,
    isImportant: false,
    actionUrl: '/professional-portal',
    actionLabel: 'View Certificate',
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
    metadata: {
      trainingRequestId: 'tr4',
      score: 95
    }
  },
  {
    id: 'n7',
    userId: 'inv1',
    type: 'reminder',
    category: 'trial',
    title: 'Patient Follow-up Due',
    message: '5 patients require follow-up visits this week for CTI-LUNG-2024-001',
    isRead: true,
    isImportant: false,
    actionUrl: '/professional-portal',
    actionLabel: 'View Schedule',
    createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
    metadata: {
      trialId: '1',
      patientCount: 5
    }
  },

  // Executive notifications (for exec1 - David O'Sullivan)
  {
    id: 'n8',
    userId: 'exec1',
    type: 'alert',
    category: 'budget',
    title: 'Budget Threshold Exceeded',
    message: 'CTI-LUNG-2024-001 has exceeded 85% of allocated budget',
    isRead: false,
    isImportant: true,
    actionUrl: '/executive-dashboard',
    actionLabel: 'View Budget Report',
    createdAt: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
    metadata: {
      trialId: '1',
      budgetUtilization: 87,
      threshold: 85
    }
  },
  {
    id: 'n9',
    userId: 'exec1',
    type: 'activity',
    category: 'enrollment',
    title: 'Enrollment Milestone Achieved',
    message: 'Multi-site breast cancer trial reached 75% enrollment target',
    isRead: false,
    isImportant: false,
    actionUrl: '/executive-dashboard',
    actionLabel: 'View Progress',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    metadata: {
      trialId: '2',
      enrollmentPercent: 75,
      milestone: 'three_quarters'
    }
  },
  {
    id: 'n10',
    userId: 'exec1',
    type: 'task',
    category: 'compliance',
    title: 'Regulatory Review Required',
    message: 'Phase II Colorectal study requires regulatory approval review',
    isRead: false,
    isImportant: true,
    actionUrl: '/executive-dashboard',
    actionLabel: 'Review Submission',
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    metadata: {
      trialId: '3',
      reviewType: 'regulatory',
      deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days from now
    }
  },
  {
    id: 'n11',
    userId: 'exec1',
    type: 'reminder',
    category: 'site',
    title: 'Site Performance Review',
    message: 'Quarterly performance review due for all active sites',
    isRead: true,
    isImportant: false,
    actionUrl: '/executive-dashboard',
    actionLabel: 'View Site Metrics',
    createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
    metadata: {
      reviewType: 'quarterly',
      siteCount: 12
    }
  },
  {
    id: 'n12',
    userId: 'exec1',
    type: 'activity',
    category: 'financial',
    title: 'Monthly Financial Report Available',
    message: 'January 2024 financial summary has been generated',
    isRead: false,
    isImportant: false,
    actionUrl: '/executive-dashboard',
    actionLabel: 'View Report',
    createdAt: new Date(Date.now() - 18 * 60 * 60 * 1000), // 18 hours ago
    metadata: {
      reportPeriod: '2024-01',
      reportType: 'monthly_financial'
    }
  }
];

// Service functions
export const dashboardService = {
  // Trials
  async getTrials(): Promise<Trial[]> {
    return Promise.resolve([...trials]);
  },

  async getTrial(id: string): Promise<Trial | null> {
    const trial = trials.find(t => t.id === id);
    return Promise.resolve(trial || null);
  },

  async createTrial(data: CreateTrialRequest): Promise<Trial> {
    const newTrial: Trial = {
      id: Date.now().toString(),
      ...data,
      status: 'Planning',
      currentEnrolledCount: 0,
      sites: [],
      documents: [],
      createdAt: new Date(),
      updatedAt: new Date()
    };
    trials.push(newTrial);
    return Promise.resolve(newTrial);
  },

  async updateTrial(data: UpdateTrialRequest): Promise<Trial | null> {
    const index = trials.findIndex(t => t.id === data.id);
    if (index === -1) return Promise.resolve(null);

    trials[index] = {
      ...trials[index],
      ...data,
      updatedAt: new Date()
    };
    return Promise.resolve(trials[index]);
  },

  async deleteTrial(id: string): Promise<boolean> {
    const index = trials.findIndex(t => t.id === id);
    if (index === -1) return Promise.resolve(false);

    trials.splice(index, 1);
    // Also remove associated site associations
    trialSiteAssociations = trialSiteAssociations.filter(tsa => tsa.trialId !== id);
    return Promise.resolve(true);
  },

  // Sites
  async getSites(): Promise<Site[]> {
    return Promise.resolve([...sites]);
  },

  async getSite(id: string): Promise<Site | null> {
    const site = sites.find(s => s.id === id);
    return Promise.resolve(site || null);
  },

  async createSite(data: CreateSiteRequest): Promise<Site> {
    const newSite: Site = {
      id: Date.now().toString(),
      ...data,
      isActive: true,
      currentPatientCount: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    sites.push(newSite);
    return Promise.resolve(newSite);
  },

  async updateSite(data: UpdateSiteRequest): Promise<Site | null> {
    const index = sites.findIndex(s => s.id === data.id);
    if (index === -1) return Promise.resolve(null);

    sites[index] = {
      ...sites[index],
      ...data,
      updatedAt: new Date()
    };
    return Promise.resolve(sites[index]);
  },

  async deleteSite(id: string): Promise<boolean> {
    const index = sites.findIndex(s => s.id === id);
    if (index === -1) return Promise.resolve(false);

    sites.splice(index, 1);
    // Also remove associated trial associations
    trialSiteAssociations = trialSiteAssociations.filter(tsa => tsa.siteId !== id);
    return Promise.resolve(true);
  },

  // Trial-Site Associations
  async getTrialSiteAssociations(): Promise<TrialSiteAssociation[]> {
    return Promise.resolve([...trialSiteAssociations]);
  },

  async getTrialSites(trialId: string): Promise<TrialSiteAssociation[]> {
    const associations = trialSiteAssociations.filter(tsa => tsa.trialId === trialId);
    return Promise.resolve(associations);
  },

  async getSiteTrials(siteId: string): Promise<TrialSiteAssociation[]> {
    const associations = trialSiteAssociations.filter(tsa => tsa.siteId === siteId);
    return Promise.resolve(associations);
  },

  async associateTrialSite(association: Omit<TrialSiteAssociation, 'createdAt' | 'updatedAt'>): Promise<TrialSiteAssociation> {
    const newAssociation: TrialSiteAssociation = {
      ...association,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    trialSiteAssociations.push(newAssociation);
    return Promise.resolve(newAssociation);
  },

  async updateTrialSiteAssociation(
    trialId: string, 
    siteId: string, 
    updates: Partial<TrialSiteAssociation>
  ): Promise<TrialSiteAssociation | null> {
    const index = trialSiteAssociations.findIndex(tsa => 
      tsa.trialId === trialId && tsa.siteId === siteId
    );
    if (index === -1) return Promise.resolve(null);

    trialSiteAssociations[index] = {
      ...trialSiteAssociations[index],
      ...updates,
      updatedAt: new Date()
    };
    return Promise.resolve(trialSiteAssociations[index]);
  },

  async removeTrialSiteAssociation(trialId: string, siteId: string): Promise<boolean> {
    const index = trialSiteAssociations.findIndex(tsa => 
      tsa.trialId === trialId && tsa.siteId === siteId
    );
    if (index === -1) return Promise.resolve(false);

    trialSiteAssociations.splice(index, 1);
    return Promise.resolve(true);
  },

  // Investigators
  async getInvestigators(): Promise<Investigator[]> {
    return Promise.resolve([...investigators]);
  },

  async getInvestigator(id: string): Promise<Investigator | null> {
    const investigator = investigators.find(i => i.id === id);
    return Promise.resolve(investigator || null);
  },

  async createInvestigator(data: CreateInvestigatorRequest): Promise<Investigator> {
    const newInvestigator: Investigator = {
      id: `inv${Date.now()}`,
      ...data,
      affiliatedSites: [],
      certifications: [],
      training: [],
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    investigators.push(newInvestigator);
    return Promise.resolve(newInvestigator);
  },

  async updateInvestigator(data: UpdateInvestigatorRequest): Promise<Investigator | null> {
    const index = investigators.findIndex(i => i.id === data.id);
    if (index === -1) return Promise.resolve(null);

    investigators[index] = {
      ...investigators[index],
      ...data,
      updatedAt: new Date()
    };
    return Promise.resolve(investigators[index]);
  },

  async deleteInvestigator(id: string): Promise<boolean> {
    const index = investigators.findIndex(i => i.id === id);
    if (index === -1) return Promise.resolve(false);

    investigators.splice(index, 1);
    // Also remove associated site associations
    investigatorSiteAssociations = investigatorSiteAssociations.filter(isa => isa.investigatorId !== id);
    return Promise.resolve(true);
  },

  // Investigator-Site Associations
  async getInvestigatorSiteAssociations(): Promise<InvestigatorSiteAssociation[]> {
    return Promise.resolve([...investigatorSiteAssociations]);
  },

  async getInvestigatorSites(investigatorId: string): Promise<InvestigatorSiteAssociation[]> {
    const associations = investigatorSiteAssociations.filter(isa => isa.investigatorId === investigatorId);
    return Promise.resolve(associations);
  },

  async getSiteInvestigators(siteId: string): Promise<InvestigatorSiteAssociation[]> {
    const associations = investigatorSiteAssociations.filter(isa => isa.siteId === siteId);
    return Promise.resolve(associations);
  },

  async associateInvestigatorSite(association: Omit<InvestigatorSiteAssociation, 'createdAt' | 'updatedAt'>): Promise<InvestigatorSiteAssociation> {
    const newAssociation: InvestigatorSiteAssociation = {
      ...association,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    investigatorSiteAssociations.push(newAssociation);
    
    // Update investigator's affiliated sites
    const investigator = investigators.find(i => i.id === association.investigatorId);
    if (investigator && !investigator.affiliatedSites.includes(association.siteId)) {
      investigator.affiliatedSites.push(association.siteId);
      investigator.updatedAt = new Date();
    }
    
    return Promise.resolve(newAssociation);
  },

  async updateInvestigatorSiteAssociation(
    investigatorId: string, 
    siteId: string, 
    updates: Partial<InvestigatorSiteAssociation>
  ): Promise<InvestigatorSiteAssociation | null> {
    const index = investigatorSiteAssociations.findIndex(isa => 
      isa.investigatorId === investigatorId && isa.siteId === siteId
    );
    if (index === -1) return Promise.resolve(null);

    investigatorSiteAssociations[index] = {
      ...investigatorSiteAssociations[index],
      ...updates,
      updatedAt: new Date()
    };
    return Promise.resolve(investigatorSiteAssociations[index]);
  },

  async removeInvestigatorSiteAssociation(investigatorId: string, siteId: string): Promise<boolean> {
    const index = investigatorSiteAssociations.findIndex(isa => 
      isa.investigatorId === investigatorId && isa.siteId === siteId
    );
    if (index === -1) return Promise.resolve(false);

    investigatorSiteAssociations.splice(index, 1);
    
    // Remove from investigator's affiliated sites
    const investigator = investigators.find(i => i.id === investigatorId);
    if (investigator) {
      investigator.affiliatedSites = investigator.affiliatedSites.filter(s => s !== siteId);
      investigator.updatedAt = new Date();
    }
    
    return Promise.resolve(true);
  },

  // Training Requests
  async getTrainingRequests(): Promise<TrainingRequest[]> {
    return Promise.resolve([...trainingRequests]);
  },

  async getTrainingRequestsByInvestigator(investigatorId: string): Promise<TrainingRequest[]> {
    const requests = trainingRequests.filter(tr => tr.investigatorId === investigatorId);
    return Promise.resolve(requests);
  },

  async getTrainingRequest(id: string): Promise<TrainingRequest | null> {
    const request = trainingRequests.find(tr => tr.id === id);
    return Promise.resolve(request || null);
  },

  async createTrainingRequest(data: CreateTrainingRequestData): Promise<TrainingRequest> {
    const investigator = investigators.find(i => i.id === data.investigatorId);
    if (!investigator) throw new Error('Investigator not found');

    const newRequest: TrainingRequest = {
      id: `tr${Date.now()}`,
      investigatorName: `${investigator.title} ${investigator.firstName} ${investigator.lastName}`,
      ...data,
      assessmentQuestions: data.assessmentQuestions.map((q, index) => ({
        ...q,
        id: `q${Date.now()}_${index}`
      })),
      status: 'Sent',
      sentBy: 'pm1', // Should be current user ID
      sentAt: new Date(),
      attempts: []
    };

    trainingRequests.push(newRequest);
    return Promise.resolve(newRequest);
  },

  async startTraining(trainingRequestId: string): Promise<TrainingRequest | null> {
    const index = trainingRequests.findIndex(tr => tr.id === trainingRequestId);
    if (index === -1) return Promise.resolve(null);

    trainingRequests[index] = {
      ...trainingRequests[index],
      status: 'In_Progress',
      startedAt: new Date()
    };
    
    return Promise.resolve(trainingRequests[index]);
  },

  async submitTrainingAssessment(
    trainingRequestId: string, 
    answers: { questionId: string; selectedOption: number }[]
  ): Promise<{ request: TrainingRequest; score: number; passed: boolean }> {
    const index = trainingRequests.findIndex(tr => tr.id === trainingRequestId);
    if (index === -1) throw new Error('Training request not found');

    const request = trainingRequests[index];
    let correctAnswers = 0;
    
    // Calculate score
    answers.forEach(answer => {
      const question = request.assessmentQuestions.find(q => q.id === answer.questionId);
      if (question && question.correctAnswer === answer.selectedOption) {
        correctAnswers++;
      }
    });

    const score = (correctAnswers / request.assessmentQuestions.length) * 100;
    const passed = score >= request.passingScore;

    // Create new attempt
    const newAttempt: TrainingAttempt = {
      id: `att${Date.now()}`,
      attemptNumber: request.attempts.length + 1,
      startedAt: request.startedAt || new Date(),
      completedAt: new Date(),
      answers,
      score,
      passed
    };

    // Update training request
    trainingRequests[index] = {
      ...request,
      status: passed ? 'Completed' : 'Failed',
      completedAt: new Date(),
      score,
      attempts: [...request.attempts, newAttempt]
    };

    // Update investigator training record if passed
    if (passed) {
      const investigator = investigators.find(i => i.id === request.investigatorId);
      if (investigator) {
        const trainingIndex = investigator.training.findIndex(
          t => t.courseName === request.courseName
        );
        if (trainingIndex !== -1) {
          investigator.training[trainingIndex] = {
            ...investigator.training[trainingIndex],
            status: 'Completed',
            completionDate: new Date()
          };
        }
      }
    }

    return Promise.resolve({
      request: trainingRequests[index],
      score,
      passed
    });
  },

  // Dashboard Stats
  async getDashboardStats(): Promise<DashboardStats> {
    const totalTrials = trials.length;
    const activeTrials = trials.filter(t => ['Active', 'Recruiting'].includes(t.status)).length;
    const totalSites = sites.length;
    const activeSites = sites.filter(s => s.isActive).length;
    const totalPatients = trials.reduce((sum, t) => sum + t.currentEnrolledCount, 0);
    const recruitingTrials = trials.filter(t => t.status === 'Recruiting').length;
    const completedTrials = trials.filter(t => t.status === 'Completed').length;
    
    const enrollmentRates = trials.map(t => 
      t.targetPatientCount > 0 ? (t.currentEnrolledCount / t.targetPatientCount) * 100 : 0
    );
    const averageEnrollmentRate = enrollmentRates.length > 0 
      ? enrollmentRates.reduce((sum, rate) => sum + rate, 0) / enrollmentRates.length 
      : 0;

    return Promise.resolve({
      totalTrials,
      activeTrials,
      totalSites,
      activeSites,
      totalPatients,
      recruitingTrials,
      completedTrials,
      averageEnrollmentRate
    });
  },

  // Protocol Reviews
  async getProtocolReviews(): Promise<ProtocolReview[]> {
    return Promise.resolve([...protocolReviews]);
  },

  async getProtocolReviewsByTrial(trialId: string): Promise<ProtocolReview[]> {
    const reviews = protocolReviews.filter(pr => pr.trialId === trialId);
    return Promise.resolve(reviews);
  },

  async getProtocolReviewsByProfessional(professionalId: string): Promise<ProtocolReview[]> {
    const reviews = protocolReviews.filter(pr => 
      pr.assignedProfessionals.includes(professionalId)
    );
    return Promise.resolve(reviews);
  },

  async getProtocolReview(id: string): Promise<ProtocolReview | null> {
    const review = protocolReviews.find(pr => pr.id === id);
    return Promise.resolve(review || null);
  },

  async createProtocolReview(data: CreateProtocolReviewData): Promise<ProtocolReview> {
    const trial = trials.find(t => t.id === data.trialId);
    if (!trial) throw new Error('Trial not found');

    const newReview: ProtocolReview = {
      id: `pr${Date.now()}`,
      trialTitle: trial.title,
      protocol: trial.protocol,
      ...data,
      questions: data.questions.map((q, index) => ({
        ...q,
        id: `prq${Date.now()}_${index}`
      })),
      createdBy: 'pm1', // Should be current user ID
      createdByName: 'Project Manager', // Should be current user name
      createdAt: new Date(),
      status: 'Sent',
      responses: []
    };

    protocolReviews.push(newReview);
    return Promise.resolve(newReview);
  },

  async startProtocolReview(protocolReviewId: string, professionalId: string): Promise<ProtocolReviewResponse | null> {
    const reviewIndex = protocolReviews.findIndex(pr => pr.id === protocolReviewId);
    if (reviewIndex === -1) return Promise.resolve(null);

    const review = protocolReviews[reviewIndex];
    const professional = investigators.find(inv => inv.id === professionalId);
    if (!professional) return Promise.resolve(null);

    // Check if response already exists
    let response = review.responses.find(r => r.professionalId === professionalId);
    
    if (!response) {
      // Create new response
      response = {
        id: `prr${Date.now()}`,
        protocolReviewId,
        professionalId,
        professionalName: `${professional.title} ${professional.firstName} ${professional.lastName}`,
        answers: [],
        status: 'In_Progress',
        startedAt: new Date()
      };
      
      review.responses.push(response);
    } else if (response.status === 'Pending') {
      // Update existing response to in progress
      response.status = 'In_Progress';
      response.startedAt = new Date();
    }

    // Update review status if it's the first response
    if (review.status === 'Sent') {
      review.status = 'In_Progress';
    }

    return Promise.resolve(response);
  },

  async submitProtocolReviewResponse(
    protocolReviewId: string,
    professionalId: string,
    answers: { questionId: string; selectedOption: number; notes?: string }[],
    notes?: string
  ): Promise<ProtocolReviewResponse | null> {
    const reviewIndex = protocolReviews.findIndex(pr => pr.id === protocolReviewId);
    if (reviewIndex === -1) return Promise.resolve(null);

    const review = protocolReviews[reviewIndex];
    const responseIndex = review.responses.findIndex(r => r.professionalId === professionalId);
    
    if (responseIndex === -1) return Promise.resolve(null);

    // Update the response
    review.responses[responseIndex] = {
      ...review.responses[responseIndex],
      answers,
      notes,
      status: 'Completed',
      completedAt: new Date()
    };

    // Check if all assigned professionals have completed
    const allCompleted = review.assignedProfessionals.every(profId => 
      review.responses.some(r => r.professionalId === profId && r.status === 'Completed')
    );

    if (allCompleted) {
      review.status = 'Completed';
    }

    return Promise.resolve(review.responses[responseIndex]);
  },

  async getProtocolReviewResponse(protocolReviewId: string, professionalId: string): Promise<ProtocolReviewResponse | null> {
    const review = protocolReviews.find(pr => pr.id === protocolReviewId);
    if (!review) return Promise.resolve(null);

    const response = review.responses.find(r => r.professionalId === professionalId);
    return Promise.resolve(response || null);
  },

  // Notifications
  async getNotifications(userId: string): Promise<Notification[]> {
    const userNotifications = notifications
      .filter(n => n.userId === userId)
      .filter(n => !n.expiresAt || n.expiresAt > new Date())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
    return Promise.resolve(userNotifications);
  },

  async getUnreadNotificationCount(userId: string): Promise<number> {
    const userNotifications = await this.getNotifications(userId);
    const unreadCount = userNotifications.filter(n => !n.isRead).length;
    return Promise.resolve(unreadCount);
  },

  async markNotificationAsRead(notificationId: string): Promise<void> {
    const index = notifications.findIndex(n => n.id === notificationId);
    if (index !== -1) {
      notifications[index].isRead = true;
    }
    return Promise.resolve();
  },

  async markAllNotificationsAsRead(userId: string): Promise<void> {
    notifications.forEach(notification => {
      if (notification.userId === userId) {
        notification.isRead = true;
      }
    });
    return Promise.resolve();
  },

  async deleteNotification(notificationId: string): Promise<void> {
    const index = notifications.findIndex(n => n.id === notificationId);
    if (index !== -1) {
      notifications.splice(index, 1);
    }
    return Promise.resolve();
  },

  async createNotification(notification: Omit<Notification, 'id' | 'createdAt'>): Promise<Notification> {
    const newNotification: Notification = {
      ...notification,
      id: `n${Date.now()}`,
      createdAt: new Date()
    };
    notifications.push(newNotification);
    return Promise.resolve(newNotification);
  }
};