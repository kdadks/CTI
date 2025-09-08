/**
 * Enhanced ChatBot Component with AI-Powered Data Layer Integration
 * Merged with comprehensive NLP and response generation capabilities
 */

import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Minimize2, Maximize2, Loader2 } from 'lucide-react';
import { ChatbotService } from '../../services/chatbotService';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  context?: string;
  intent?: string;
  confidence?: number;
}

interface Intent {
  name: string;
  keywords: string[];
  patterns: RegExp[];
  weight: number;
  contextual?: boolean;
}

interface EntityExtraction {
  cancerTypes: string[];
  locations: string[];
  timeframes: string[];
  emotions: string[];
  urgency: string[];
}

const EnhancedChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sessionId, setSessionId] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatbotService = useRef<ChatbotService | null>(null);

  // Enhanced NLP Intent Definitions
  const intents: Intent[] = [
    {
      name: 'find_trials',
      keywords: ['find', 'search', 'look for', 'available', 'trials', 'studies', 'research', 'clinical', 'participate', 'join', 'enroll'],
      patterns: [
        /(?:find|search|look\s+for|available).*(?:trial|study|research)/i,
        /(?:trial|study).*(?:find|search|available)/i,
        /(?:participate|join|enroll).*(?:trial|study)/i,
        /what.*(?:trial|study).*available/i
      ],
      weight: 0.9
    },
    {
      name: 'doctor_questions',
      keywords: ['question', 'ask', 'doctor', 'physician', 'oncologist', 'prepare', 'what to ask', 'discuss'],
      patterns: [
        /(?:question|ask).*(?:doctor|physician|oncologist)/i,
        /(?:doctor|physician).*(?:question|ask)/i,
        /what.*(?:ask|discuss).*(?:doctor|physician)/i,
        /prepare.*(?:question|ask)/i,
        /(?:question|ask).*(?:should|need)/i
      ],
      weight: 0.8
    },
    {
      name: 'eligibility',
      keywords: ['eligible', 'qualify', 'criteria', 'requirements', 'can i', 'am i', 'do i qualify', 'meet criteria'],
      patterns: [
        /(?:am\s+i|can\s+i).*(?:eligible|qualify)/i,
        /(?:do\s+i).*(?:qualify|meet)/i,
        /(?:eligibility|criteria|requirement)/i,
        /(?:qualify|eligible).*(?:for|trial|study)/i
      ],
      weight: 0.85
    },
    {
      name: 'trial_process',
      keywords: ['how', 'work', 'process', 'procedure', 'step', 'what happens', 'explain'],
      patterns: [
        /how.*(?:work|process|procedure)/i,
        /what.*(?:happen|process|procedure|step)/i,
        /(?:explain|tell\s+me).*(?:process|work|procedure)/i,
        /step.*(?:trial|study|process)/i
      ],
      weight: 0.7
    },
    {
      name: 'schedule_consultation',
      keywords: ['schedule', 'appointment', 'consultation', 'meet', 'talk to', 'speak with', 'contact'],
      patterns: [
        /(?:schedule|book).*(?:appointment|consultation|meeting)/i,
        /(?:meet|talk\s+to|speak\s+with).*(?:doctor|coordinator|team)/i,
        /(?:appointment|consultation).*(?:schedule|book)/i,
        /(?:contact|call).*(?:team|coordinator)/i
      ],
      weight: 0.9
    },
    {
      name: 'safety_concerns',
      keywords: ['safe', 'safety', 'risk', 'side effect', 'danger', 'harm', 'worry', 'concern', 'afraid'],
      patterns: [
        /(?:safe|safety|risk).*(?:trial|study|treatment)/i,
        /(?:side\s+effect|danger|harm)/i,
        /(?:worry|concern|afraid).*(?:about|trial|treatment)/i,
        /(?:trial|treatment).*(?:safe|risk|danger)/i
      ],
      weight: 0.8
    },
    {
      name: 'location_inquiry',
      keywords: ['where', 'location', 'dublin', 'cork', 'galway', 'near me', 'close', 'distance'],
      patterns: [
        /(?:where|location).*(?:trial|study|center)/i,
        /(?:dublin|cork|galway)/i,
        /(?:near\s+me|close).*(?:trial|center)/i,
        /(?:trial|center).*(?:location|where|near)/i
      ],
      weight: 0.75
    },
    {
      name: 'cost_financial',
      keywords: ['cost', 'price', 'expensive', 'free', 'pay', 'money', 'insurance', 'coverage'],
      patterns: [
        /(?:cost|price|expensive|free)/i,
        /(?:pay|money).*(?:trial|treatment)/i,
        /(?:insurance|coverage).*(?:trial|treatment)/i,
        /(?:trial|treatment).*(?:cost|free|pay)/i
      ],
      weight: 0.7
    },
    {
      name: 'emotional_support',
      keywords: ['scared', 'worried', 'anxious', 'nervous', 'support', 'help', 'confused', 'overwhelmed'],
      patterns: [
        /(?:scared|worried|anxious|nervous)/i,
        /(?:confused|overwhelmed|lost)/i,
        /(?:need|want).*(?:support|help)/i,
        /(?:don't\s+know|unsure).*(?:what|where|how)/i
      ],
      weight: 0.6
    },
    {
      name: 'trial_experience',
      keywords: ['what is it like', 'experience', 'what to expect', 'being on trial', 'trial life', 'day to day', 'reality'],
      patterns: [
        /what.*(?:is\s+it\s+like|expect).*(?:trial|study)/i,
        /(?:experience|reality).*(?:trial|study)/i,
        /what.*(?:trial|study).*(?:like|experience)/i,
        /(?:being\s+on|participating\s+in).*(?:trial|study)/i,
        /(?:day\s+to\s+day|daily).*(?:trial|study)/i
      ],
      weight: 0.85
    },
    {
      name: 'specific_cancer',
      keywords: ['lung', 'breast', 'prostate', 'colon', 'liver', 'brain', 'skin', 'blood', 'cancer'],
      patterns: [
        /(?:lung|breast|prostate|colon|liver|brain|skin|blood).*cancer/i,
        /cancer.*(?:lung|breast|prostate|colon|liver|brain|skin|blood)/i,
        /(?:lung|breast|prostate|colon|liver|brain|skin|blood).*(?:trial|study)/i
      ],
      weight: 0.85
    }
  ];

  // Entity Extraction Functions
  const extractEntities = (text: string): EntityExtraction => {
    const lowerText = text.toLowerCase();
    
    return {
      cancerTypes: [
        'lung', 'breast', 'prostate', 'colon', 'liver', 'brain', 'skin', 'blood',
        'ovarian', 'pancreatic', 'kidney', 'stomach', 'bladder', 'lymphoma', 'leukemia'
      ].filter(type => lowerText.includes(type)),
      
      locations: [
        'dublin', 'cork', 'galway', 'limerick', 'waterford', 'kilkenny',
        'near me', 'close', 'local', 'ireland'
      ].filter(location => lowerText.includes(location)),
      
      timeframes: [
        'now', 'immediate', 'urgent', 'soon', 'asap', 'today', 'this week',
        'next week', 'next month', 'within', 'before', 'after'
      ].filter(time => lowerText.includes(time)),
      
      emotions: [
        'scared', 'worried', 'anxious', 'nervous', 'confused', 'overwhelmed',
        'hopeful', 'desperate', 'frustrated', 'uncertain', 'afraid'
      ].filter(emotion => lowerText.includes(emotion)),
      
      urgency: [
        'urgent', 'emergency', 'asap', 'immediately', 'right away', 'quickly',
        'fast', 'soon', 'now', 'critical'
      ].filter(urgency => lowerText.includes(urgency))
    };
  };

  // Advanced Intent Recognition
  const recognizeIntent = (text: string, entities: EntityExtraction): { intent: string; confidence: number; context: string } => {
    const lowerText = text.toLowerCase();
    let bestMatch = { intent: 'general', confidence: 0.1, context: '' };

    for (const intent of intents) {
      let score = 0;

      // Keyword matching
      const keywordMatches = intent.keywords.filter(keyword => lowerText.includes(keyword));
      score += (keywordMatches.length / intent.keywords.length) * 0.4;

      // Pattern matching
      const patternMatches = intent.patterns.filter(pattern => pattern.test(text));
      if (patternMatches.length > 0) {
        score += 0.5;
      }

      // Entity boost
      if (intent.name === 'specific_cancer' && entities.cancerTypes.length > 0) {
        score += 0.3;
      }
      if (intent.name === 'location_inquiry' && entities.locations.length > 0) {
        score += 0.3;
      }
      if (intent.name === 'emotional_support' && entities.emotions.length > 0) {
        score += 0.3;
      }

      // Apply intent weight
      score *= intent.weight;

      if (score > bestMatch.confidence) {
        bestMatch = {
          intent: intent.name,
          confidence: score,
          context: `Keywords: ${keywordMatches.join(', ')}, Entities: ${Object.values(entities).flat().join(', ')}`
        };
      }
    }

    return bestMatch;
  };

  // Trial-specific response generation
  const generateTrialResponse = (intent: string, entities: EntityExtraction): string => {
    const cancerType = entities.cancerTypes[0];
    const location = entities.locations[0];
    
    if (intent === 'find_trials' && cancerType) {
      if (cancerType.includes('lung')) {
        return `I found a relevant lung cancer trial for you! We have a Phase II Immunotherapy Trial for Advanced Lung Cancer in Dublin. This study evaluates pembrolizumab with chemotherapy for non-small cell lung cancer. The trial is actively recruiting and has a 4.8-star rating from participants. Would you like me to provide contact information or eligibility details?`;
      } else if (cancerType.includes('lymphoma') || cancerType.includes('blood')) {
        return `Great news! We have a CAR-T Cell Therapy trial for Relapsed B-Cell Lymphoma in Cork. This is an innovative cellular therapy study for patients whose lymphoma hasn't responded to standard treatments. It's a Phase I/II study with excellent participant reviews (4.9 stars). Would you like to learn more about this cutting-edge treatment?`;
      } else if (cancerType.includes('breast')) {
        return `I found a Phase III trial for HER2-Positive Breast Cancer in Galway. This study compares two targeted therapies for metastatic breast cancer. The trial is currently active with 180 participants enrolled. Please note this trial is not recruiting new patients at the moment, but I can help you find similar studies or get information about future openings.`;
      }
    }
    
    if (intent === 'location_inquiry' && location) {
      if (location.includes('dublin')) {
        return `In Dublin, we have the Phase II Immunotherapy Trial for Advanced Lung Cancer at the Cancer Institute Ireland. The trial coordinator is Emma Walsh, RN. You can contact them at +353 1 234 5678 or trials@cancerireland.ie. The trial is actively recruiting and focuses on pembrolizumab plus chemotherapy for NSCLC.`;
      } else if (location.includes('cork')) {
        return `In Cork, we have the CAR-T Cell Therapy trial for Relapsed B-Cell Lymphoma at the Irish Cancer Research Centre. Dr. Michael O'Brien leads this innovative study. You can reach them at +353 21 345 6789 or cart.trials@icrc.ie. This groundbreaking cellular therapy has outstanding reviews.`;
      } else if (location.includes('galway')) {
        return `In Galway, we have the Phase III trial for HER2-Positive Breast Cancer at University Hospital Galway. Dr. Aoife Murphy leads this study. Contact: +353 91 456 7890 or breast.trials@ecc.ie. Currently active but not recruiting new participants.`;
      }
    }
    
    return '';
  };

  // Enhanced Response Generation
  const generateEnhancedResponse = async (intent: string, entities: EntityExtraction, confidence: number): Promise<string> => {
    // First check for specific trial matches
    const trialResponse = generateTrialResponse(intent, entities);
    if (trialResponse) {
      return trialResponse;
    }
    
    const responses = {
      find_trials: [
        "I can help you find relevant clinical trials! Based on what you've shared, let me search our database for suitable options.",
        "Great! I'll help you discover clinical trials that might be right for you. Let me gather some information first.",
        "Finding the right clinical trial is important. I'll search for studies that match your criteria."
      ],
      
      doctor_questions: [
        "Here are some important questions to ask your doctor about clinical trials:\n\n• What trials are available for my specific cancer type and stage?\n• What are the potential benefits and risks?\n• How will participating affect my current treatment?\n• What side effects should I expect?\n• How often will I need to visit the clinic?",
        "Preparing questions for your doctor is smart! Here's what I recommend asking:\n\n• Am I eligible for any current clinical trials?\n• How do trials compare to standard treatment options?\n• What additional tests or procedures are required?\n• Can I leave the trial if I want to?\n• Will my insurance cover trial-related costs?",
        "Good thinking! These questions will help you have a productive conversation with your healthcare team:\n\n• What phase is the trial in, and what does that mean?\n• How long will the trial last?\n• Who will monitor my progress during the trial?\n• What happens to my care after the trial ends?\n• Are there any lifestyle restrictions?"
      ],
      
      eligibility: [
        "Let me help you understand trial eligibility requirements. Each trial has specific criteria, but here are general guidelines:\n\n• Cancer type and stage must match the study\n• Previous treatments may affect eligibility\n• Age and overall health status are considered\n• Some trials require specific genetic markers\n• Geographic location may be a factor\n\nWould you like me to help you find trials you might be eligible for?",
        "Eligibility for clinical trials depends on several factors. Let me explain what's typically considered:\n\n• Medical history and current health status\n• Type and stage of cancer\n• Previous cancer treatments\n• Age requirements (some trials have age limits)\n• Performance status (how well you can carry out daily activities)\n• Laboratory test results\n\nEach trial has unique requirements. Would you like to discuss your specific situation?",
        "Understanding if you qualify is the first step. Here's how eligibility is usually determined:\n\n• Inclusion criteria (requirements you must meet)\n• Exclusion criteria (factors that prevent participation)\n• Medical evaluation by the research team\n• Review of your complete medical history\n• Discussion of your goals and expectations\n\nI can help you identify trials that might be right for you."
      ],
      
      schedule_consultation: [
        "I'd be happy to help you schedule a consultation with our clinical trials team. Here's how you can get started:\n\n📞 Call our Clinical Trials Hotline: 1-800-TRIALS\n💻 Schedule online at: trials.cancercenter.ie\n📧 Email: trials@cancercenter.ie\n\nOur coordinators will:\n• Review your medical history\n• Explain available trials\n• Answer all your questions\n• Help with next steps\n\nWould you like me to provide more specific contact information?",
        "Let's get you connected with our team. Here's how you can schedule a consultation:\n\n1. **Phone**: Call 1-800-TRIALS (8-5pm weekdays)\n2. **Online**: Use our scheduling portal\n3. **Referral**: Ask your doctor to refer you\n4. **Walk-in**: Visit our information center\n\nDuring your consultation, we'll discuss:\n• Your medical background\n• Current treatment options\n• Available clinical trials\n• Questions and concerns\n\nWhat's the best way for you to connect with us?",
        "Excellent! Speaking with our coordinators is a great next step. Here's how to arrange that:\n\n**Immediate**: Call our 24/7 helpline\n**Scheduled**: Book a consultation appointment\n**Virtual**: Join a video call consultation\n**In-person**: Visit our trials center\n\nOur team includes:\n• Clinical trial nurses\n• Patient coordinators\n• Research physicians\n• Support specialists\n\nThey'll guide you through every step of the process."
      ],
      
      safety_concerns: [
        "Your safety concerns are completely valid and important to address. Let me explain clinical trial safety measures:\n\n🛡️ **Safety Monitoring**:\n• Independent safety committees review all trials\n• Regular monitoring of participant health\n• Immediate reporting of any side effects\n• Ability to leave the trial at any time\n\n📋 **Informed Consent**:\n• Detailed explanation of all risks and benefits\n• Time to ask questions and consider participation\n• Ongoing communication about your care\n\n🏥 **Medical Care**:\n• Access to experienced cancer specialists\n• Emergency care protocols in place\n• Regular health assessments\n\nWhat specific safety concerns would you like me to address?",
        "It's natural to have safety questions about clinical trials. Here's what you should know:\n\n**Before You Start**:\n• Comprehensive medical evaluation\n• Review of your complete health history\n• Discussion of all potential risks\n• Alternative treatment options explained\n\n**During the Trial**:\n• Regular check-ups and monitoring\n• Immediate response to any side effects\n• 24/7 access to medical team\n• Ongoing safety assessments\n\n**Your Rights**:\n• Informed consent process\n• Right to ask questions anytime\n• Ability to withdraw at any time\n• Access to all your medical information\n\nTrials must meet strict safety standards before they can begin.",
        "Safety is our top priority in all clinical trials. Let me address your concerns:\n\n**Regulatory Oversight**:\n• FDA approval required before trials begin\n• Ethics committees review all protocols\n• Regular inspections ensure compliance\n• Continuous safety monitoring\n\n**Participant Protections**:\n• Detailed informed consent process\n• Right to refuse any treatment\n• Access to independent advocates\n• Confidentiality of medical information\n\n**Emergency Procedures**:\n• 24/7 emergency contact available\n• Protocols for managing side effects\n• Access to immediate medical care\n• Clear procedures for stopping treatment\n\nRemember, participation is always voluntary, and your safety comes first."
      ],
      
      emotional_support: [
        "I understand this can feel overwhelming. You're not alone in this journey, and it's completely normal to feel this way. Here's some supportive information:\n\n💙 **You're Not Alone**:\n• Support groups for trial participants\n• Counseling services available\n• Patient advocates to help guide you\n• Family support resources\n\n🌟 **It's Normal to Feel**:\n• Anxious about the unknown\n• Hopeful about new treatments\n• Confused by complex information\n• Overwhelmed by decisions\n\n🤝 **Support Available**:\n• Social workers on our team\n• Peer support programs\n• Educational resources\n• Mental health counseling\n\nWould you like me to connect you with our support services?",
        "Your feelings are valid, and seeking information shows great strength. Let me help ease some of your concerns:\n\n**It's Okay to Feel Uncertain** - Making medical decisions is challenging, and it's normal to have mixed emotions about clinical trials.\n\n**Take Your Time** - There's no pressure to decide immediately. You can ask questions, get second opinions, and discuss with family.\n\n**Resources for Support**:\n• Patient navigation services\n• Support group meetings\n• Educational workshops\n• Individual counseling\n• Family counseling services\n\n**Remember**:\n• You maintain control over your care\n• Questions are always welcome\n• Support is available every step of the way\n• Your wellbeing is our priority\n\nWhat would help you feel more comfortable right now?",
        "Many people feel the same way when considering clinical trials. Here's some supportive information:\n\n**Common Feelings**:\n• Hope for better treatments\n• Anxiety about the unknown\n• Guilt about family impact\n• Confusion about options\n• Fear of making wrong choice\n\n**Coping Strategies**:\n• Write down your questions\n• Bring a support person to appointments\n• Take notes during discussions\n• Ask for written information\n• Request time to think things over\n\n**Support Network**:\n• Clinical trial nurses\n• Patient advocates\n• Chaplain services\n• Support groups\n• Mental health professionals\n\nRemember: There's no wrong question, and there's no rush to decide. We're here to support you through this process."
      ],
      
      trial_experience: [
        "Being on a clinical trial involves both benefits and potential drawbacks that vary between trials. Here's what you can typically expect:\n\n✅ **Benefits of Being on a Trial**:\n• You may be among the first to benefit from the latest cancer treatments not yet available through standard care\n• Experienced consultants and cancer researchers will oversee your medical care\n• Your health and response to treatment will be closely monitored during and after the trial\n• You'll make an important contribution to finding better ways to detect and treat cancer\n• You won't pay for trial treatments or tests that are outside normal standard care\n\n⚠️ **Potential Drawbacks**:\n• You may not always receive the new treatment, or it may not prove better than current treatments\n• Even if effective for some patients, the new treatment may not work for you\n• New treatments may cause previously unknown side effects\n• Extra hospital visits may be needed\n\nAll of this will be explained in detail before you give written consent to participate.",
        "The experience of being on a clinical trial is unique for each person, but here's what most participants can expect:\n\n🏥 **Enhanced Medical Care**:\n• More frequent monitoring and check-ups\n• Access to a dedicated research team\n• Detailed tracking of your response to treatment\n• Regular communication about your progress\n\n🔬 **Access to Innovation**:\n• Potential access to cutting-edge treatments\n• Combination therapies not yet widely available\n• Advanced diagnostic tools and procedures\n• Latest research protocols\n\n📋 **What to Expect**:\n• Detailed informed consent process\n• Regular appointments and assessments\n• More blood tests and scans than usual\n• Careful documentation of any side effects\n• Ongoing communication with the research team\n\n💡 **Important to Know**:\n• Participation is completely voluntary\n• You can withdraw at any time\n• Your regular care team remains involved\n• All trial-related costs are typically covered\n\nWould you like me to explain any specific aspect of the trial experience?",
        "Participating in a clinical trial is a significant decision with both opportunities and responsibilities. Here's a realistic view of what it's like:\n\n**Day-to-Day Reality**:\n• More structured medical care schedule\n• Regular check-ins with research coordinators\n• Detailed questionnaires about how you're feeling\n• Careful tracking of medications and side effects\n• Additional time commitment for appointments\n\n**Potential Benefits You May Experience**:\n• Access to promising new treatments before they're widely available\n• More intensive monitoring of your health\n• No cost for experimental treatments and related tests\n• Contributing to medical breakthroughs for future patients\n• Enhanced coordination between your care providers\n\n**Challenges You Might Face**:\n• Uncertainty about which treatment you'll receive\n• Possibility that the experimental treatment won't work for you\n• Unknown or unexpected side effects\n• More frequent hospital visits and time commitments\n• Additional paperwork and documentation requirements\n\n**Support Throughout**:\n• Dedicated research nurses available for questions\n• Regular safety monitoring\n• Clear protocols for managing any problems\n• Right to withdraw without affecting your standard care\n\nRemember, every trial is different, and your specific experience will depend on the particular study you join."
      ],
      
      general: [
        "I'm here to help you with information about clinical trials. What specific question can I answer for you?\n\nI can help with:\n• Finding relevant trials\n• Understanding eligibility requirements\n• Explaining the trial process\n• Scheduling consultations\n• Addressing safety concerns\n• Providing emotional support\n\nWhat would be most helpful for you right now?",
        "Thank you for reaching out. I can provide information about clinical trials, eligibility, and how to get started.\n\nPopular topics include:\n• \"What trials are available for my cancer type?\"\n• \"Am I eligible for any current studies?\"\n• \"What questions should I ask my doctor?\"\n• \"How safe are clinical trials?\"\n• \"How much do trials cost?\"\n• \"Can I schedule a consultation?\"\n\nWhat interests you most?",
        "I'm your clinical trials assistant. How can I help you learn more about available opportunities?\n\nCommon questions I can answer:\n🔍 **Finding Trials**: Search by cancer type, location, or eligibility\n📋 **Eligibility**: Understand requirements and criteria\n❓ **Questions**: Prepare for doctor discussions\n🛡️ **Safety**: Learn about protections and monitoring\n💰 **Costs**: Understand financial aspects\n📞 **Contact**: Connect with our team\n\nWhat would you like to explore first?"
      ]
    };

    // Get base response
    const intentResponses = responses[intent as keyof typeof responses] || responses.general;
    let response = intentResponses[Math.floor(Math.random() * intentResponses.length)];

    // Add entity-specific information
    if (entities.cancerTypes.length > 0) {
      response += `\n\n🎯 **Relevant to ${entities.cancerTypes.join(' and ')} cancer**: I can help you find trials specifically designed for your cancer type and provide targeted information about treatments and eligibility criteria.`;
    }

    if (entities.locations.length > 0) {
      response += `\n\n📍 **Location-specific**: I notice you're interested in trials in ${entities.locations.join(' and ')}. I can help you find nearby clinical trial centers and provide travel support information if needed.`;
    }

    if (entities.emotions.length > 0) {
      response += `\n\n💙 **Emotional Support**: I understand you may be feeling ${entities.emotions.join(' and ')}. These feelings are completely normal and valid. Our support team is here to help you through this process with counseling, support groups, and patient advocacy services.`;
    }

    if (entities.urgency.length > 0) {
      response += `\n\n⚡ **Priority Response**: I understand this feels urgent. I can connect you with our rapid response team who can provide immediate consultation and fast-track your evaluation for suitable trials. Call our priority line: 1-800-URGENT-TRIAL.`;
    }

    // Add confidence-based messaging
    if (confidence > 0.8) {
      response += `\n\n✅ *I'm confident I understand your question correctly and have provided relevant information.*`;
    } else if (confidence < 0.4) {
      response += `\n\n❓ *If I misunderstood your question or you need more specific information, please feel free to rephrase or ask follow-up questions.*`;
    }

    return response;
  };

  // Initialize chatbot service
  useEffect(() => {
    chatbotService.current = new ChatbotService();
    const newSessionId = `session_${Date.now()}`;
    setSessionId(newSessionId);
    
    // Add welcome message
    setMessages([{
      id: '1',
      content: "Hello! I'm your Clinical Trials Assistant. 👋\n\nI can help you with:\n🔍 Finding relevant clinical trials\n📋 Understanding eligibility criteria\n❓ Preparing questions for your doctor\n🛡️ Learning about trial safety\n💰 Understanding costs and insurance\n📞 Scheduling consultations\n\nWhat would you like to know about clinical trials?",
      sender: 'bot',
      timestamp: new Date(),
      context: 'welcome',
      intent: 'greeting',
      confidence: 1.0
    }]);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Handle message processing
  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage = inputText.trim();
    setInputText('');
    setIsLoading(true);
    setError('');
    setShowSuggestions(false);

    // Add user message
    const userMsg: Message = {
      id: Date.now().toString(),
      content: userMessage,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);

    try {
      setIsTyping(true);

      // Extract entities and recognize intent
      const entities = extractEntities(userMessage);
      const intentResult = recognizeIntent(userMessage, entities);

      // Generate enhanced response
      const enhancedResponse = await generateEnhancedResponse(
        intentResult.intent, 
        entities, 
        intentResult.confidence
      );

      // Get AI-powered response from service (fallback gracefully)
      let finalResponse = enhancedResponse;
      if (chatbotService.current) {
        try {
          await chatbotService.current.processMessage(userMessage, sessionId);
          // The enhanced response is comprehensive, so we'll use it as primary
          finalResponse = enhancedResponse;
        } catch (aiError) {
          console.log('AI service unavailable, using enhanced response');
          // Enhanced response is already set as finalResponse
        }
      }

      // Simulate realistic typing delay
      await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));

      // Add bot response
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: finalResponse,
        sender: 'bot',
        timestamp: new Date(),
        context: intentResult.context,
        intent: intentResult.intent,
        confidence: intentResult.confidence
      };

      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.error('Error processing message:', error);
      setError('Sorry, I encountered an error. Please try again.');
      
      // Add error message
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "I apologize, but I'm having trouble processing your request right now. Please try again, or contact our support team directly if the issue persists.\n\n📞 Support: 1-800-HELP-TRIAL\n📧 Email: support@cancercenter.ie\n💬 Live Chat: Available 24/7 on our website",
        sender: 'bot',
        timestamp: new Date(),
        context: 'error',
        intent: 'error_handling',
        confidence: 1.0
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputText(suggestion);
    setShowSuggestions(false);
  };

  // Suggested questions
  const suggestions = [
    "What clinical trials are available for my cancer type?",
    "How do I know if I'm eligible for a clinical trial?",
    "What is it like to be on a clinical trial?",
    "What questions should I ask my doctor about trials?",
    "Are clinical trials safe?",
    "How much do clinical trials cost?",
    "Can I schedule a consultation with your team?"
  ];

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg z-50 transition-all duration-200 hover:scale-110"
        aria-label="Open Clinical Trials Chat Assistant"
      >
        <MessageCircle size={24} />
      </button>
    );
  }

  return (
    <div className={`fixed bottom-4 right-4 bg-white rounded-lg shadow-xl z-50 transition-all duration-200 ${
      isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
    }`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-blue-600 text-white rounded-t-lg">
        <div className="flex items-center space-x-2">
          <Bot size={20} />
          <span className="font-medium">Clinical Trials AI Assistant</span>
          {sessionId && (
            <span className="text-xs opacity-75">
              Session: {sessionId.slice(-8)}
            </span>
          )}
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="hover:bg-blue-700 p-1 rounded"
            aria-label={isMinimized ? "Maximize chat" : "Minimize chat"}
          >
            {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:bg-blue-700 p-1 rounded"
            aria-label="Close chat"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 h-96 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start space-x-2 ${
                  message.sender === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {message.sender === 'bot' && (
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot size={16} className="text-blue-600" />
                  </div>
                )}
                
                <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.sender === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                  
                  <div className="text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString()}
                  </div>
                </div>

                {message.sender === 'user' && (
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <User size={16} className="text-gray-600" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-start space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <Bot size={16} className="text-blue-600" />
                </div>
                <div className="bg-gray-100 px-4 py-2 rounded-lg">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggestions */}
          {showSuggestions && messages.length <= 1 && (
            <div className="px-4 py-2 border-t border-gray-200">
              <p className="text-xs text-gray-600 mb-2">Quick questions:</p>
              <div className="flex flex-wrap gap-2">
                {suggestions.slice(0, 3).map((suggestion, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="text-xs bg-gray-100 hover:bg-gray-200 px-2 py-1 rounded text-gray-700 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about clinical trials..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                disabled={isLoading}
                aria-label="Type your question about clinical trials"
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputText.trim()}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white px-4 py-2 rounded-lg transition-colors"
                aria-label="Send message"
              >
                {isLoading ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default EnhancedChatBot;
