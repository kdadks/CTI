/**
 * Normalized Cancer Trials Q&A Data
 * AI-powered data structure for intelligent chatbot responses
 */

export interface QuestionAnswer {
  id: string;
  category: string;
  question: string;
  answer: string;
  keywords: string[];
  semanticTags: string[];
  relatedQuestions: string[];
  confidence: number;
  context: string[];
  priority: number;
  lastUpdated: Date;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  keywords: string[];
  subcategories?: string[];
}

export const initialCategories: Category[] = [
  {
    id: 'general',
    name: 'General Information',
    description: 'Basic information about cancer trials',
    keywords: ['what', 'general', 'basic', 'information', 'overview'],
  },
  {
    id: 'participation',
    name: 'Participation & Eligibility',
    description: 'Information about joining and eligibility for trials',
    keywords: ['participate', 'join', 'eligible', 'qualify', 'criteria', 'requirements'],
  },
  {
    id: 'benefits_risks',
    name: 'Benefits & Risks',
    description: 'Benefits, drawbacks, and safety concerns',
    keywords: ['benefit', 'risk', 'drawback', 'safety', 'side effect', 'advantage'],
  },
  {
    id: 'process',
    name: 'Trial Process',
    description: 'How trials work and what to expect',
    keywords: ['process', 'procedure', 'how', 'work', 'duration', 'timeline'],
  },
  {
    id: 'practical',
    name: 'Practical Information',
    description: 'Cost, location, and logistics',
    keywords: ['cost', 'location', 'travel', 'reimbursement', 'practical'],
  },
  {
    id: 'support',
    name: 'Support & Resources',
    description: 'Where to get help and additional information',
    keywords: ['support', 'help', 'contact', 'nurseline', 'resources'],
  },
];

export const initialQuestionsAnswers: QuestionAnswer[] = [
  {
    id: 'qa_001',
    category: 'general',
    question: 'What are cancer trials?',
    answer: 'Cancer trials look at new ways to prevent, detect, and treat cancer. They can also help improve the quality of life for people with cancer. Most trials involve testing new drugs, surgery, immunotherapy or radiotherapy treatments which show promise or new combinations of existing treatments. Cancer trials are highly regulated and follow a long and careful research process to make sure they are as safe as possible.',
    keywords: ['cancer trials', 'clinical trials', 'research', 'new treatments', 'drugs', 'immunotherapy', 'radiotherapy', 'surgery', 'regulated', 'safe'],
    semanticTags: ['definition', 'overview', 'types of treatments', 'safety', 'regulation'],
    relatedQuestions: ['qa_002', 'qa_003', 'qa_008'],
    confidence: 0.95,
    context: ['first-time visitor', 'general inquiry', 'education'],
    priority: 1,
    lastUpdated: new Date('2024-01-15'),
  },
  {
    id: 'qa_002',
    category: 'benefits_risks',
    question: 'How would I benefit from participating in a cancer trial?',
    answer: 'Participating in a cancer trial offers several significant benefits:\n\n**Access to Advanced Treatment:**\n• You may be among the first to benefit from the latest cancer treatments that are not yet available through the health service or other means\n• Access to a treatment, combination of treatments, or procedure not available as standard for your type of cancer\n\n**Expert Medical Care:**\n• Experienced consultants and cancer researchers will oversee your medical care\n• You would be closely monitored by your doctor, clinical research nurse or research radiation therapist, and experienced researchers\n• Your health care and response to treatment will be closely monitored during and after the trial\n\n**Financial Benefits:**\n• You do not have to pay for treatments or tests (such as scans) that you receive, which are outside of your normal standard of care\n\n**Contributing to Research:**\n• You will be making an important contribution to finding better ways to detect and treat cancer\n• You may be helping to find answers to cancer for future generations',
    keywords: ['benefit', 'access', 'new treatment', 'latest treatments', 'experienced consultants', 'closely monitored', 'no cost', 'contribution', 'future generations', 'expert care', 'advanced treatment'],
    semanticTags: ['benefits', 'access to treatment', 'expert monitoring', 'cost coverage', 'altruism', 'care quality', 'research contribution'],
    relatedQuestions: ['qa_001', 'qa_003', 'qa_007', 'qa_016'],
    confidence: 0.95,
    context: ['considering participation', 'weighing options', 'benefits focused'],
    priority: 2,
    lastUpdated: new Date('2024-08-21'),
  },
  {
    id: 'qa_003',
    category: 'benefits_risks',
    question: 'Are there drawbacks to participating in cancer trials?',
    answer: 'The treatment you would get during a trial may be different to what you would receive if you were not on a trial. There might be some side effects, some of which are not yet known. You might have to visit your hospital more often for blood tests, scans and other assessments.',
    keywords: ['drawbacks', 'different treatment', 'side effects', 'unknown effects', 'frequent visits', 'hospital visits', 'blood tests', 'scans'],
    semanticTags: ['risks', 'side effects', 'inconvenience', 'unknown factors', 'frequent monitoring'],
    relatedQuestions: ['qa_002', 'qa_004', 'qa_007'],
    confidence: 0.90,
    context: ['concerned about risks', 'weighing options', 'safety focused'],
    priority: 2,
    lastUpdated: new Date('2024-01-15'),
  },
  {
    id: 'qa_004',
    category: 'process',
    question: 'How long do cancer trials last?',
    answer: 'Trials can take place over many years and may involve up to hundreds or thousands of patients. Each trial is different and the number of patients taking part and the length of time you would be on a trial depends on what was being tested.',
    keywords: ['duration', 'how long', 'many years', 'hundreds of patients', 'thousands of patients', 'varies', 'depends on testing'],
    semanticTags: ['duration', 'timeline', 'patient numbers', 'variability'],
    relatedQuestions: ['qa_005', 'qa_001', 'qa_009'],
    confidence: 0.88,
    context: ['planning', 'time commitment', 'logistics'],
    priority: 3,
    lastUpdated: new Date('2024-01-15'),
  },
  {
    id: 'qa_005',
    category: 'process',
    question: 'When would I know the results of the trial?',
    answer: 'When your trial treatment is complete you would continue to be monitored, sometimes over many years. This is so that the trial team can build up a reliable picture of the effectiveness of the treatment. When the trial is complete, the results would be published in a medical journal and available from your trial team. If new information relevant to your taking part in the trial became available during the trial, you would be kept informed.',
    keywords: ['results', 'when', 'monitoring', 'many years', 'effectiveness', 'medical journal', 'published', 'informed', 'new information'],
    semanticTags: ['results timeline', 'long-term monitoring', 'publication', 'ongoing communication'],
    relatedQuestions: ['qa_004', 'qa_006', 'qa_007'],
    confidence: 0.87,
    context: ['results interested', 'long-term planning', 'scientific process'],
    priority: 3,
    lastUpdated: new Date('2024-01-15'),
  },
  {
    id: 'qa_006',
    category: 'participation',
    question: 'Could I withdraw from a trial?',
    answer: 'Of course. Taking part in a cancer trial is entirely voluntary; you can decide not to take part or if you do, you can withdraw at any stage. Your choice would not affect your relationship with your doctor or the care you would receive.',
    keywords: ['withdraw', 'voluntary', 'choice', 'any stage', 'relationship with doctor', 'care not affected'],
    semanticTags: ['withdrawal', 'voluntary participation', 'patient rights', 'care continuity'],
    relatedQuestions: ['qa_002', 'qa_007', 'qa_009'],
    confidence: 0.95,
    context: ['patient rights', 'flexibility', 'safety concerns'],
    priority: 1,
    lastUpdated: new Date('2024-01-15'),
  },
  {
    id: 'qa_007',
    category: 'benefits_risks',
    question: 'Would taking part affect the care I receive?',
    answer: 'On a trial you are likely to receive more care as you would be monitored very closely and see your trial doctor and support team more often. You would have more opportunities to ask about your treatment, progress and general well-being.',
    keywords: ['care', 'more care', 'monitored closely', 'trial doctor', 'support team', 'opportunities', 'ask questions', 'treatment', 'progress', 'well-being'],
    semanticTags: ['enhanced care', 'frequent monitoring', 'support team', 'communication opportunities'],
    relatedQuestions: ['qa_002', 'qa_003', 'qa_008'],
    confidence: 0.91,
    context: ['care quality', 'support focused', 'monitoring'],
    priority: 2,
    lastUpdated: new Date('2024-01-15'),
  },
  {
    id: 'qa_008',
    category: 'general',
    question: 'Why are cancer trials important?',
    answer: 'New and more effective approaches to cancer prevention, detection and treatment cannot be developed without cancer trials. All cancer treatments used today were once tested through a cancer trial. Cancer trials enable access to new treatments and help researchers increase knowledge on the best way to deliver these treatments. By taking part in a cancer trial you would be helping to test new ways to prevent, detect or treat cancer.',
    keywords: ['important', 'effective approaches', 'prevention', 'detection', 'treatment', 'developed', 'all treatments tested', 'access', 'researchers', 'knowledge', 'helping'],
    semanticTags: ['importance', 'medical advancement', 'research contribution', 'historical context', 'future impact'],
    relatedQuestions: ['qa_001', 'qa_002', 'qa_012'],
    confidence: 0.93,
    context: ['motivation', 'big picture', 'contribution to science'],
    priority: 2,
    lastUpdated: new Date('2024-01-15'),
  },
  {
    id: 'qa_009',
    category: 'participation',
    question: 'Can I take part in a cancer trial?',
    answer: 'Cancer trials are not open for all types of cancer and are not always available in all hospitals in different parts of the country. Each trial has strict criteria for who can take part. For example, a trial might be for a certain age group, a particular type or stage of cancer, for patients with specific previous treatments, or may exclude patients with other certain conditions or illnesses. Your doctor can advise you of any cancer trials available for your disease type, either in the hospital where you are being seen or another hospital, and assess whether taking part in a trial is suitable for you and in your best interests.',
    keywords: ['can I take part', 'eligibility', 'not all types', 'not all hospitals', 'strict criteria', 'age group', 'type of cancer', 'stage', 'previous treatments', 'exclude conditions', 'doctor advise', 'suitable', 'best interests'],
    semanticTags: ['eligibility criteria', 'availability', 'geographic limitations', 'medical suitability', 'doctor consultation'],
    relatedQuestions: ['qa_010', 'qa_011', 'qa_012'],
    confidence: 0.94,
    context: ['eligibility focused', 'specific requirements', 'doctor consultation needed'],
    priority: 1,
    lastUpdated: new Date('2024-01-15'),
  },
  {
    id: 'qa_010',
    category: 'practical',
    question: 'Does it cost to join a cancer trial?',
    answer: 'You will not be paid and you do not have to pay to take part in a cancer trial. If you require additional monitoring which, for example, involves giving blood samples or receiving scans or x-rays, these will also be included. You might not be reimbursed for travel, accommodation or other costs you may incur when on a cancer trial (there are some trials with reimbursements).',
    keywords: ['cost', 'no payment', 'free', 'additional monitoring', 'blood samples', 'scans', 'x-rays', 'included', 'not reimbursed', 'travel', 'accommodation', 'some reimbursements'],
    semanticTags: ['no cost', 'free participation', 'monitoring included', 'travel expenses', 'financial considerations'],
    relatedQuestions: ['qa_009', 'qa_011', 'qa_012'],
    confidence: 0.90,
    context: ['financial concerns', 'practical planning', 'cost considerations'],
    priority: 2,
    lastUpdated: new Date('2024-01-15'),
  },
  {
    id: 'qa_011',
    category: 'support',
    question: 'How can I find out more about cancer trials?',
    answer: 'Just Ask Your Doctor! or your healthcare professional if there is a cancer trial currently available that would suit you. You can also find a list of open cancer trials here and you can call the Irish Cancer Society\'s Cancer Nurseline on Freephone 1800 200 700.',
    keywords: ['find out more', 'ask doctor', 'healthcare professional', 'available', 'suit you', 'list of trials', 'Irish Cancer Society', 'Cancer Nurseline', '1800 200 700'],
    semanticTags: ['information sources', 'doctor consultation', 'cancer society', 'nurseline', 'contact information'],
    relatedQuestions: ['qa_009', 'qa_012', 'qa_001'],
    confidence: 0.92,
    context: ['seeking information', 'next steps', 'contact focused'],
    priority: 1,
    lastUpdated: new Date('2024-01-15'),
  },
  {
    id: 'qa_012',
    category: 'general',
    question: 'What types of cancer trials are available?',
    answer: 'Cancer trials can focus on prevention, early detection, treatment, or improving quality of life. Treatment trials test new drugs, surgical techniques, radiation therapy, immunotherapy, or combinations of treatments. Prevention trials look at ways to reduce cancer risk, while screening trials test new methods for early detection.',
    keywords: ['types', 'prevention', 'early detection', 'treatment', 'quality of life', 'new drugs', 'surgical techniques', 'radiation therapy', 'immunotherapy', 'combinations', 'reduce risk', 'screening'],
    semanticTags: ['trial types', 'prevention', 'detection', 'treatment options', 'quality of life'],
    relatedQuestions: ['qa_001', 'qa_008', 'qa_009'],
    confidence: 0.89,
    context: ['trial types', 'comprehensive overview', 'treatment options'],
    priority: 2,
    lastUpdated: new Date('2024-01-15'),
  },
  {
    id: 'qa_013',
    category: 'benefits_risks',
    question: 'What is it like to be on a trial?',
    answer: 'There are a number of benefits to taking part in a cancer trial and some potential drawbacks. These can vary between trials and will be explained to you in detail before you give your written consent to participate.',
    keywords: ['what is it like', 'experience', 'being on trial', 'participate', 'benefits', 'drawbacks', 'written consent', 'explained'],
    semanticTags: ['trial experience', 'participation overview', 'benefits and risks', 'informed consent'],
    relatedQuestions: ['qa_014', 'qa_015', 'qa_002', 'qa_003'],
    confidence: 0.94,
    context: ['trial experience', 'comprehensive overview', 'considering participation'],
    priority: 1,
    lastUpdated: new Date('2024-08-21'),
  },
  {
    id: 'qa_014',
    category: 'benefits_risks',
    question: 'What are the benefits of being on a cancer trial?',
    answer: 'Benefits of participating in a cancer trial include: You may be among the first to benefit from the latest cancer treatments that are not yet available through the health service or another means. Experienced consultants and cancer researchers will oversee your medical care. Your health care and response to treatment will be closely monitored during and after the trial. You will be making an important contribution to finding better ways to detect and treat cancer. You do not have to pay for treatments or tests (such as scans) that you receive, which are outside of your normal standard of care.',
    keywords: ['benefits', 'latest treatments', 'first to benefit', 'experienced consultants', 'cancer researchers', 'closely monitored', 'contribution', 'detect and treat', 'no payment', 'free tests', 'scans', 'standard care'],
    semanticTags: ['trial benefits', 'early access', 'expert care', 'monitoring', 'research contribution', 'cost benefits'],
    relatedQuestions: ['qa_013', 'qa_015', 'qa_002', 'qa_007'],
    confidence: 0.96,
    context: ['benefits focused', 'early access', 'quality care', 'contribution'],
    priority: 1,
    lastUpdated: new Date('2024-08-21'),
  },
  {
    id: 'qa_015',
    category: 'benefits_risks',
    question: 'What are the potential drawbacks of being on a cancer trial?',
    answer: 'Potential drawbacks of participating in a cancer trial include: You may not always receive the new treatment, or the new treatment may not prove to be any better than treatments currently available. Even if a new treatment is effective for some patients, it may not work for you. Treatments can have side effects, and new treatments may cause side effects not previously known to doctors. Extra visits to the hospital may be needed.',
    keywords: ['drawbacks', 'potential risks', 'may not receive', 'not better', 'may not work', 'side effects', 'unknown side effects', 'extra visits', 'hospital visits', 'not previously known'],
    semanticTags: ['trial risks', 'uncertainty', 'side effects', 'unknown effects', 'time commitment', 'treatment limitations'],
    relatedQuestions: ['qa_013', 'qa_014', 'qa_003', 'qa_007'],
    confidence: 0.95,
    context: ['risks focused', 'potential concerns', 'informed decision'],
    priority: 1,
    lastUpdated: new Date('2024-08-21'),
  },
  {
    id: 'qa_016',
    category: 'benefits_risks',
    question: 'What is it like to be on a trial?',
    answer: 'There are a number of benefits to taking part in a cancer trial and some potential drawbacks. These can vary between trials and will be explained to you in detail before you give your written consent to participate.\n\n**Benefits:**\n• You may be among the first to benefit from the latest cancer treatments that are not yet available through the health service or another means\n• Experienced consultants and cancer researchers will oversee your medical care\n• Your health care and response to treatment will be closely monitored during and after the trial\n• You will be making an important contribution to finding better ways to detect and treat cancer\n• You do not have to pay for treatments or tests (such as scans) that you receive, which are outside of your normal standard of care\n\n**Potential Drawbacks:**\n• You may not always receive the new treatment, or the new treatment may not prove to be any better than treatments currently available\n• Even if a new treatment is effective for some patients, it may not work for you\n• Treatments can have side effects, and new treatments may cause side effects not previously known to doctors\n• Extra visits to the hospital may be needed',
    keywords: ['what is it like', 'experience', 'trial experience', 'benefits', 'drawbacks', 'first to benefit', 'latest treatments', 'experienced consultants', 'closely monitored', 'contribution', 'no cost', 'may not receive', 'may not work', 'side effects', 'extra visits'],
    semanticTags: ['trial experience', 'comprehensive overview', 'benefits and risks', 'informed consent', 'monitoring', 'cost coverage', 'expert care', 'research contribution'],
    relatedQuestions: ['qa_002', 'qa_003', 'qa_013', 'qa_014', 'qa_015'],
    confidence: 0.98,
    context: ['comprehensive information', 'weighing options', 'trial experience', 'informed decision'],
    priority: 1,
    lastUpdated: new Date('2024-08-21'),
  },
];

// Specific Clinical Trials Data from the platform
export interface ClinicalTrial {
  id: string;
  title: string;
  phase: string;
  condition: string;
  location: string;
  status: 'recruiting' | 'active' | 'completed';
  participants: number;
  maxParticipants: number;
  sponsor: string;
  principalInvestigator?: string;
  description: string;
  eligibility: string[];
  lastUpdated: string;
  rating: number;
  objectives?: {
    primary: string;
    secondary: string[];
  };
  procedures?: string[];
  risks?: string[];
  contact?: {
    coordinatorName: string;
    phone: string;
    email: string;
    address: string;
  };
  keywords: string[];
  semanticTags: string[];
}

export const clinicalTrials: ClinicalTrial[] = [
  {
    id: 'ct_001',
    title: 'Phase II Immunotherapy Trial for Advanced Lung Cancer',
    phase: 'Phase II',
    condition: 'Non-Small Cell Lung Cancer',
    location: 'Dublin, Ireland',
    status: 'recruiting',
    participants: 45,
    maxParticipants: 60,
    sponsor: 'Cancer Institute Ireland',
    principalInvestigator: 'Dr. Sarah Johnson, MD, PhD',
    description: 'A randomized, double-blind, placebo-controlled study evaluating the efficacy and safety of pembrolizumab in combination with chemotherapy for advanced non-small cell lung cancer. This study aims to improve overall survival and progression-free survival compared to standard chemotherapy alone.',
    eligibility: [
      'Age 18-75',
      'Histologically confirmed NSCLC',
      'ECOG Performance Status 0-1',
      'Adequate organ function',
      'Life expectancy of at least 12 weeks',
      'No prior PD-1/PD-L1 inhibitor treatment'
    ],
    lastUpdated: '2025-01-08',
    rating: 4.8,
    objectives: {
      primary: 'To evaluate the overall survival (OS) of participants treated with pembrolizumab plus chemotherapy versus chemotherapy alone.',
      secondary: [
        'Progression-free survival (PFS)',
        'Overall response rate (ORR)',
        'Duration of response',
        'Safety and tolerability',
        'Quality of life measures'
      ]
    },
    procedures: [
      'Initial screening and eligibility assessment',
      'Baseline imaging studies (CT, PET scan)',
      'Blood tests and biomarker analysis',
      'Treatment administration every 3 weeks',
      'Regular follow-up visits and monitoring',
      'Long-term survival follow-up'
    ],
    risks: [
      'Common side effects: fatigue, nausea, decreased appetite',
      'Immune-related adverse events',
      'Infusion reactions',
      'Potential for disease progression',
      'Unknown long-term effects'
    ],
    contact: {
      coordinatorName: 'Emma Walsh, RN',
      phone: '+353 1 234 5678',
      email: 'trials@cancerireland.ie',
      address: 'Cancer Institute Ireland, Dublin 2, Ireland'
    },
    keywords: ['lung cancer', 'NSCLC', 'immunotherapy', 'pembrolizumab', 'chemotherapy', 'advanced cancer', 'dublin', 'phase II'],
    semanticTags: ['immunotherapy', 'lung cancer', 'advanced stage', 'combination therapy', 'recruiting', 'dublin location']
  },
  {
    id: 'ct_002',
    title: 'CAR-T Cell Therapy for Relapsed B-Cell Lymphoma',
    phase: 'Phase I/II',
    condition: 'B-Cell Lymphoma',
    location: 'Cork, Ireland',
    status: 'recruiting',
    participants: 12,
    maxParticipants: 25,
    sponsor: 'Irish Cancer Research Centre',
    description: 'First-in-human study of CD19-directed CAR-T cell therapy in patients with relapsed or refractory B-cell lymphoma. This innovative cellular therapy represents a breakthrough approach for patients who have not responded to conventional treatments.',
    eligibility: [
      'Age 18-70',
      'Relapsed/refractory B-cell lymphoma',
      'Prior standard therapy',
      'Adequate cardiac function',
      'ECOG Performance Status 0-2',
      'Measurable disease'
    ],
    lastUpdated: '2025-01-07',
    rating: 4.9,
    objectives: {
      primary: 'To evaluate the safety and tolerability of CD19-directed CAR-T cell therapy in relapsed/refractory B-cell lymphoma.',
      secondary: [
        'Overall response rate',
        'Complete response rate',
        'Duration of response',
        'Progression-free survival',
        'CAR-T cell expansion and persistence'
      ]
    },
    procedures: [
      'Leukapheresis for T-cell collection',
      'CAR-T cell manufacturing (2-3 weeks)',
      'Lymphodepleting chemotherapy',
      'CAR-T cell infusion',
      'Intensive monitoring for 30 days',
      'Long-term follow-up for 15 years'
    ],
    risks: [
      'Cytokine release syndrome (CRS)',
      'Immune effector cell-associated neurotoxicity syndrome (ICANS)',
      'Infections due to immunosuppression',
      'B-cell aplasia',
      'Manufacturing failure risk'
    ],
    contact: {
      coordinatorName: 'Dr. Michael O\'Brien',
      phone: '+353 21 345 6789',
      email: 'cart.trials@icrc.ie',
      address: 'Irish Cancer Research Centre, Cork, Ireland'
    },
    keywords: ['lymphoma', 'B-cell', 'CAR-T', 'cellular therapy', 'relapsed', 'refractory', 'cork', 'phase I/II'],
    semanticTags: ['cellular therapy', 'lymphoma', 'innovative treatment', 'relapsed disease', 'recruiting', 'cork location']
  },
  {
    id: 'ct_003',
    title: 'Novel Targeted Therapy for HER2+ Breast Cancer',
    phase: 'Phase III',
    condition: 'HER2-Positive Breast Cancer',
    location: 'Galway, Ireland',
    status: 'active',
    participants: 180,
    maxParticipants: 200,
    sponsor: 'European Cancer Consortium',
    description: 'Multicenter study comparing trastuzumab deruxtecan vs. trastuzumab emtansine in patients with HER2-positive metastatic breast cancer. This study aims to establish a new standard of care for HER2-positive metastatic breast cancer.',
    eligibility: [
      'HER2-positive breast cancer',
      'Metastatic disease',
      'Prior trastuzumab therapy',
      'ECOG PS 0-2',
      'Adequate organ function',
      'No brain metastases (or stable treated brain mets)'
    ],
    lastUpdated: '2025-01-06',
    rating: 4.7,
    objectives: {
      primary: 'To compare progression-free survival of trastuzumab deruxtecan versus trastuzumab emtansine.',
      secondary: [
        'Overall survival',
        'Overall response rate',
        'Duration of response',
        'Safety and tolerability',
        'Quality of life assessment'
      ]
    },
    procedures: [
      'Baseline tumor assessment',
      'HER2 testing confirmation',
      'Randomization to treatment arm',
      'Treatment every 3 weeks',
      'Regular imaging assessments',
      'Safety monitoring'
    ],
    risks: [
      'Interstitial lung disease',
      'Nausea and vomiting',
      'Fatigue',
      'Hair loss',
      'Low blood counts',
      'Liver function changes'
    ],
    contact: {
      coordinatorName: 'Dr. Aoife Murphy',
      phone: '+353 91 456 7890',
      email: 'breast.trials@ecc.ie',
      address: 'University Hospital Galway, Galway, Ireland'
    },
    keywords: ['breast cancer', 'HER2 positive', 'targeted therapy', 'trastuzumab', 'metastatic', 'galway', 'phase III'],
    semanticTags: ['targeted therapy', 'breast cancer', 'metastatic disease', 'HER2 positive', 'active', 'galway location']
  }
];

// Enhanced Q&A data that includes specific trial information
export const trialSpecificQA: QuestionAnswer[] = [
  {
    id: 'tqa_001',
    category: 'specific_trials',
    question: 'What lung cancer trials are available?',
    answer: 'We currently have a Phase II Immunotherapy Trial for Advanced Lung Cancer recruiting patients in Dublin. This study is evaluating pembrolizumab (an immunotherapy drug) in combination with chemotherapy for advanced non-small cell lung cancer. The trial is sponsored by Cancer Institute Ireland and led by Dr. Sarah Johnson. They are looking for 60 participants total and currently have 45 enrolled. The trial has a 4.8-star rating from participants.',
    keywords: ['lung cancer', 'NSCLC', 'immunotherapy', 'pembrolizumab', 'dublin', 'phase II', 'recruiting'],
    semanticTags: ['specific trial', 'lung cancer', 'immunotherapy', 'dublin location', 'actively recruiting'],
    relatedQuestions: ['tqa_002', 'tqa_007', 'qa_009'],
    confidence: 0.95,
    context: ['lung cancer inquiry', 'specific trial interest', 'location based'],
    priority: 1,
    lastUpdated: new Date('2025-08-21'),
  },
  {
    id: 'tqa_002',
    category: 'specific_trials',
    question: 'Are there any lymphoma trials available?',
    answer: 'Yes! We have an exciting CAR-T Cell Therapy trial for Relapsed B-Cell Lymphoma in Cork. This is a Phase I/II first-in-human study of CD19-directed CAR-T cell therapy for patients whose lymphoma has come back or hasn\'t responded to standard treatments. It\'s led by Dr. Michael O\'Brien at the Irish Cancer Research Centre. They\'re looking for 25 participants and currently have 12 enrolled. This innovative cellular therapy has a 4.9-star rating.',
    keywords: ['lymphoma', 'B-cell', 'CAR-T', 'cellular therapy', 'relapsed', 'refractory', 'cork', 'innovative'],
    semanticTags: ['specific trial', 'lymphoma', 'cellular therapy', 'cork location', 'innovative treatment'],
    relatedQuestions: ['tqa_001', 'tqa_003', 'qa_012'],
    confidence: 0.95,
    context: ['lymphoma inquiry', 'advanced treatment', 'innovation focused'],
    priority: 1,
    lastUpdated: new Date('2025-08-21'),
  },
  {
    id: 'tqa_003',
    category: 'specific_trials',
    question: 'What breast cancer trials are available?',
    answer: 'We have a Phase III trial for HER2-Positive Breast Cancer in Galway. This multicenter study is comparing two targeted therapies: trastuzumab deruxtecan versus trastuzumab emtansine for patients with HER2-positive metastatic breast cancer. The trial is sponsored by the European Cancer Consortium and led by Dr. Aoife Murphy. They\'re looking for 200 participants and currently have 180 enrolled. The trial is active (not recruiting new patients at the moment) and has a 4.7-star rating.',
    keywords: ['breast cancer', 'HER2 positive', 'targeted therapy', 'trastuzumab', 'metastatic', 'galway', 'phase III'],
    semanticTags: ['specific trial', 'breast cancer', 'targeted therapy', 'galway location', 'active trial'],
    relatedQuestions: ['tqa_001', 'tqa_002', 'qa_009'],
    confidence: 0.95,
    context: ['breast cancer inquiry', 'targeted therapy', 'HER2 positive'],
    priority: 1,
    lastUpdated: new Date('2025-08-21'),
  },
  {
    id: 'tqa_004',
    category: 'location',
    question: 'What trials are available in Dublin?',
    answer: 'In Dublin, we have the Phase II Immunotherapy Trial for Advanced Lung Cancer at the Cancer Institute Ireland. This study is evaluating pembrolizumab plus chemotherapy for non-small cell lung cancer. The trial coordinator is Emma Walsh, RN, and you can contact them at +353 1 234 5678 or trials@cancerireland.ie. The trial is actively recruiting and has excellent participant reviews (4.8 stars).',
    keywords: ['dublin', 'location', 'lung cancer', 'immunotherapy', 'contact', 'recruiting'],
    semanticTags: ['location specific', 'dublin trials', 'contact information', 'recruiting'],
    relatedQuestions: ['tqa_005', 'tqa_006', 'qa_011'],
    confidence: 0.94,
    context: ['location inquiry', 'dublin specific', 'contact focused'],
    priority: 1,
    lastUpdated: new Date('2025-08-21'),
  },
  {
    id: 'tqa_005',
    category: 'location',
    question: 'What trials are available in Cork?',
    answer: 'In Cork, we have the CAR-T Cell Therapy trial for Relapsed B-Cell Lymphoma at the Irish Cancer Research Centre. This is a groundbreaking cellular therapy study for patients whose lymphoma hasn\'t responded to standard treatments. The principal investigator is Dr. Michael O\'Brien, and you can contact them at +353 21 345 6789 or cart.trials@icrc.ie. This trial is recruiting and has outstanding reviews (4.9 stars).',
    keywords: ['cork', 'location', 'lymphoma', 'CAR-T', 'cellular therapy', 'contact', 'recruiting'],
    semanticTags: ['location specific', 'cork trials', 'contact information', 'cellular therapy'],
    relatedQuestions: ['tqa_004', 'tqa_006', 'tqa_002'],
    confidence: 0.94,
    context: ['location inquiry', 'cork specific', 'innovative treatment'],
    priority: 1,
    lastUpdated: new Date('2025-08-21'),
  },
  {
    id: 'tqa_006',
    category: 'location',
    question: 'What trials are available in Galway?',
    answer: 'In Galway, we have the Phase III trial for HER2-Positive Breast Cancer at University Hospital Galway. This study is comparing two targeted therapies for metastatic breast cancer. The trial is led by Dr. Aoife Murphy, and you can contact them at +353 91 456 7890 or breast.trials@ecc.ie. Please note this trial is currently active but not recruiting new participants at this time.',
    keywords: ['galway', 'location', 'breast cancer', 'HER2', 'targeted therapy', 'contact', 'active'],
    semanticTags: ['location specific', 'galway trials', 'contact information', 'not recruiting'],
    relatedQuestions: ['tqa_004', 'tqa_005', 'tqa_003'],
    confidence: 0.94,
    context: ['location inquiry', 'galway specific', 'trial status'],
    priority: 1,
    lastUpdated: new Date('2025-08-21'),
  },
  {
    id: 'tqa_007',
    category: 'eligibility',
    question: 'Am I eligible for the lung cancer trial?',
    answer: 'For the Phase II Immunotherapy Trial for Advanced Lung Cancer in Dublin, the main eligibility criteria include: you must be 18-75 years old, have histologically confirmed non-small cell lung cancer (NSCLC), have an ECOG Performance Status of 0-1, adequate organ function, and a life expectancy of at least 12 weeks. You cannot have had prior treatment with PD-1/PD-L1 inhibitors. The best way to determine if you\'re eligible is to contact the trial coordinator Emma Walsh at +353 1 234 5678.',
    keywords: ['eligibility', 'lung cancer', 'NSCLC', 'criteria', 'age', 'performance status', 'contact'],
    semanticTags: ['eligibility criteria', 'lung cancer trial', 'specific requirements', 'contact for assessment'],
    relatedQuestions: ['tqa_001', 'tqa_004', 'qa_009'],
    confidence: 0.93,
    context: ['eligibility inquiry', 'lung cancer specific', 'qualification assessment'],
    priority: 1,
    lastUpdated: new Date('2025-08-21'),
  },
  {
    id: 'tqa_008',
    category: 'practical',
    question: 'How do I contact someone about these trials?',
    answer: 'You can contact our trial coordinators directly:\n\n**Dublin (Lung Cancer Trial):** Emma Walsh, RN at +353 1 234 5678 or trials@cancerireland.ie\n\n**Cork (Lymphoma Trial):** Dr. Michael O\'Brien at +353 21 345 6789 or cart.trials@icrc.ie\n\n**Galway (Breast Cancer Trial):** Dr. Aoife Murphy at +353 91 456 7890 or breast.trials@ecc.ie\n\nYou can also call the Irish Cancer Society\'s Cancer Nurseline at 1800 200 700 for general guidance.',
    keywords: ['contact', 'phone', 'email', 'coordinators', 'nurseline', 'dublin', 'cork', 'galway'],
    semanticTags: ['contact information', 'trial coordinators', 'phone numbers', 'email addresses'],
    relatedQuestions: ['tqa_004', 'tqa_005', 'tqa_006', 'qa_011'],
    confidence: 0.96,
    context: ['contact focused', 'practical information', 'next steps'],
    priority: 1,
    lastUpdated: new Date('2025-08-21'),
  }
];

// Add trial-specific questions to the main questions array
export const extendedQuestionsAnswers = [...initialQuestionsAnswers, ...trialSpecificQA];

// Enhanced categories with trial-specific category
export const extendedCategories: Category[] = [
  ...initialCategories,
  {
    id: 'specific_trials',
    name: 'Available Trials',
    description: 'Information about specific clinical trials currently available',
    keywords: ['available trials', 'current studies', 'recruiting', 'specific trials', 'trial details'],
    subcategories: ['lung cancer', 'breast cancer', 'lymphoma', 'dublin', 'cork', 'galway']
  },
  {
    id: 'location',
    name: 'Trial Locations',
    description: 'Information about trials available in specific locations',
    keywords: ['location', 'where', 'dublin', 'cork', 'galway', 'near me', 'local'],
    subcategories: ['dublin trials', 'cork trials', 'galway trials']
  }
];

// Trial search and matching functions
export const findTrialsByCondition = (condition: string): ClinicalTrial[] => {
  const searchTerm = condition.toLowerCase();
  return clinicalTrials.filter(trial => 
    trial.condition.toLowerCase().includes(searchTerm) ||
    trial.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm)) ||
    trial.semanticTags.some(tag => tag.toLowerCase().includes(searchTerm))
  );
};

export const findTrialsByLocation = (location: string): ClinicalTrial[] => {
  const searchTerm = location.toLowerCase();
  return clinicalTrials.filter(trial => 
    trial.location.toLowerCase().includes(searchTerm)
  );
};

export const findTrialsByStatus = (status: 'recruiting' | 'active' | 'completed'): ClinicalTrial[] => {
  return clinicalTrials.filter(trial => trial.status === status);
};

export const searchTrials = (query: string): ClinicalTrial[] => {
  const searchTerm = query.toLowerCase();
  return clinicalTrials.filter(trial => 
    trial.title.toLowerCase().includes(searchTerm) ||
    trial.condition.toLowerCase().includes(searchTerm) ||
    trial.description.toLowerCase().includes(searchTerm) ||
    trial.keywords.some(keyword => keyword.toLowerCase().includes(searchTerm)) ||
    trial.semanticTags.some(tag => tag.toLowerCase().includes(searchTerm))
  );
};

// Semantic relationships and intent mapping
export const semanticRelationships = {
  synonyms: {
    'trial': ['study', 'research', 'clinical trial', 'clinical study'],
    'participate': ['join', 'take part', 'enroll', 'enter'],
    'benefit': ['advantage', 'positive', 'help', 'good'],
    'risk': ['drawback', 'negative', 'side effect', 'danger'],
    'cost': ['price', 'money', 'payment', 'financial'],
    'doctor': ['physician', 'oncologist', 'healthcare professional', 'medical team'],
  },
  concepts: {
    'eligibility': ['criteria', 'requirements', 'qualify', 'suitable', 'can I'],
    'safety': ['safe', 'risk', 'side effects', 'monitoring', 'careful'],
    'process': ['how it works', 'procedure', 'steps', 'timeline', 'duration'],
    'support': ['help', 'contact', 'nurseline', 'resources', 'assistance'],
  }
};

export const emotionalContext = {
  'concerned': ['worried', 'anxious', 'scared', 'nervous', 'uncertain'],
  'hopeful': ['optimistic', 'positive', 'encouraged', 'interested'],
  'confused': ['unclear', 'don\'t understand', 'complicated', 'overwhelmed'],
  'determined': ['ready', 'willing', 'committed', 'motivated'],
};

// Main exports for the chatbot system
export const questionsAnswers = extendedQuestionsAnswers;
export const categories = extendedCategories;
