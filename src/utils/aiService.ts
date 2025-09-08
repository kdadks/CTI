/**
 * AI Service Utility
 * Handles AI-powered text processing and normalization
 */

export interface TextAnalysis {
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence: number;
  emotions: string[];
  keywords: string[];
  intent: string;
  urgency: 'low' | 'medium' | 'high';
  entities: {
    cancerTypes: string[];
    treatments: string[];
    locations: string[];
    timeframes: string[];
  };
}

export interface TextNormalization {
  originalText: string;
  normalizedText: string;
  corrections: string[];
  expandedAbbreviations: { [key: string]: string };
}

export class AIService {
  private medicalAbbreviations: { [key: string]: string } = {
    'ca': 'cancer',
    'chemo': 'chemotherapy',
    'rad': 'radiation',
    'onc': 'oncology',
    'dx': 'diagnosis',
    'tx': 'treatment',
    'rx': 'prescription',
    'pt': 'patient',
    'dr': 'doctor',
    'mets': 'metastases',
    'bx': 'biopsy',
    'hx': 'history',
    'sx': 'symptoms',
    'fu': 'follow up',
    'adj': 'adjuvant',
    'neo': 'neoadjuvant',
    'palliat': 'palliative',
    'qol': 'quality of life',
    'ae': 'adverse event',
    'sae': 'serious adverse event',
    'pfs': 'progression free survival',
    'os': 'overall survival',
    'cr': 'complete response',
    'pr': 'partial response',
    'sd': 'stable disease',
    'pd': 'progressive disease'
  };

  private cancerTypes = [
    'breast cancer', 'lung cancer', 'prostate cancer', 'colorectal cancer',
    'melanoma', 'lymphoma', 'leukemia', 'brain cancer', 'pancreatic cancer',
    'ovarian cancer', 'kidney cancer', 'liver cancer', 'stomach cancer',
    'bladder cancer', 'thyroid cancer', 'cervical cancer', 'endometrial cancer',
    'esophageal cancer', 'head and neck cancer', 'bone cancer', 'sarcoma'
  ];

  private treatments = [
    'chemotherapy', 'radiation therapy', 'surgery', 'immunotherapy',
    'targeted therapy', 'hormone therapy', 'stem cell transplant',
    'clinical trial', 'combination therapy', 'neoadjuvant', 'adjuvant',
    'palliative care', 'supportive care'
  ];

  private locations = [
    'dublin', 'cork', 'galway', 'limerick', 'waterford', 'kilkenny',
    'wexford', 'carlow', 'kildare', 'meath', 'louth', 'monaghan',
    'cavan', 'longford', 'westmeath', 'offaly', 'laois', 'tipperary',
    'clare', 'kerry', 'donegal', 'sligo', 'mayo', 'roscommon', 'leitrim'
  ];

  /**
   * Analyze text for sentiment, intent, and entities
   */
  public analyzeText(text: string): TextAnalysis {
    const normalizedText = text.toLowerCase().trim();
    
    return {
      sentiment: this.analyzeSentiment(normalizedText),
      confidence: this.calculateConfidence(normalizedText),
      emotions: this.extractEmotions(normalizedText),
      keywords: this.extractKeywords(normalizedText),
      intent: this.detectIntent(normalizedText),
      urgency: this.assessUrgency(normalizedText),
      entities: {
        cancerTypes: this.extractCancerTypes(normalizedText),
        treatments: this.extractTreatments(normalizedText),
        locations: this.extractLocations(normalizedText),
        timeframes: this.extractTimeframes(normalizedText)
      }
    };
  }

  /**
   * Normalize text by expanding abbreviations and correcting common errors
   */
  public normalizeText(text: string): TextNormalization {
    const originalText = text;
    let normalizedText = text.toLowerCase();
    const corrections: string[] = [];
    const expandedAbbreviations: { [key: string]: string } = {};

    // Expand medical abbreviations
    for (const [abbr, full] of Object.entries(this.medicalAbbreviations)) {
      const regex = new RegExp(`\\b${abbr}\\b`, 'gi');
      if (regex.test(normalizedText)) {
        normalizedText = normalizedText.replace(regex, full);
        expandedAbbreviations[abbr] = full;
      }
    }

    // Common spelling corrections for medical terms
    const commonCorrections: { [key: string]: string } = {
      'cancor': 'cancer',
      'kemo': 'chemotherapy',
      'kemotherapy': 'chemotherapy',
      'radation': 'radiation',
      'docktor': 'doctor',
      'docter': 'doctor',
      'tretment': 'treatment',
      'treatement': 'treatment',
      'symtoms': 'symptoms',
      'sympton': 'symptom',
      'tumer': 'tumor',
      'tumur': 'tumor'
    };

    for (const [incorrect, correct] of Object.entries(commonCorrections)) {
      const regex = new RegExp(`\\b${incorrect}\\b`, 'gi');
      if (regex.test(normalizedText)) {
        normalizedText = normalizedText.replace(regex, correct);
        corrections.push(`${incorrect} → ${correct}`);
      }
    }

    // Remove extra whitespace and punctuation
    normalizedText = normalizedText.replace(/\s+/g, ' ').trim();
    normalizedText = normalizedText.replace(/[^\w\s]/g, ' ').replace(/\s+/g, ' ');

    return {
      originalText,
      normalizedText,
      corrections,
      expandedAbbreviations
    };
  }

  /**
   * Extract structured information from text
   */
  public extractStructuredInfo(text: string): {
    medicalConcepts: string[];
    actionItems: string[];
    questions: string[];
    concerns: string[];
  } {
    const normalizedText = text.toLowerCase();
    
    return {
      medicalConcepts: this.extractMedicalConcepts(normalizedText),
      actionItems: this.extractActionItems(normalizedText),
      questions: this.extractQuestions(text), // Use original text for proper punctuation
      concerns: this.extractConcerns(normalizedText)
    };
  }

  /**
   * Generate response suggestions based on text analysis
   */
  public generateResponseSuggestions(analysis: TextAnalysis): string[] {
    const suggestions: string[] = [];
    
    // Intent-based suggestions
    switch (analysis.intent) {
      case 'find_trials':
        suggestions.push(
          "Let me help you find clinical trials for your condition",
          "I can provide information about trial eligibility criteria",
          "Would you like to know about trials in your area?"
        );
        break;
      case 'safety_concerns':
        suggestions.push(
          "I understand you have safety concerns. Let me address them",
          "Clinical trials have strict safety protocols",
          "You can withdraw from a trial at any time"
        );
        break;
      case 'doctor_questions':
        suggestions.push(
          "Here are some important questions to ask your doctor",
          "I can help you prepare for your next appointment",
          "Let's create a list of questions together"
        );
        break;
    }

    // Emotion-based suggestions
    if (analysis.emotions.includes('worried') || analysis.emotions.includes('anxious')) {
      suggestions.push(
        "I understand this can be overwhelming. Let me help",
        "It's normal to have concerns about clinical trials"
      );
    }

    if (analysis.emotions.includes('hopeful') || analysis.emotions.includes('determined')) {
      suggestions.push(
        "It's great that you're taking an active role in your care",
        "Your positive attitude is an important part of your journey"
      );
    }

    // Entity-based suggestions
    if (analysis.entities.cancerTypes.length > 0) {
      suggestions.push(
        `I can help you find trials specifically for ${analysis.entities.cancerTypes[0]}`,
        "Let me provide information about your specific cancer type"
      );
    }

    if (analysis.entities.locations.length > 0) {
      suggestions.push(
        `I can help you find trials in ${analysis.entities.locations[0]}`,
        "Let me check what's available in your area"
      );
    }

    return suggestions.slice(0, 3); // Return top 3 suggestions
  }

  // Private helper methods

  private analyzeSentiment(text: string): 'positive' | 'negative' | 'neutral' {
    const positiveWords = ['hope', 'good', 'better', 'helpful', 'positive', 'optimistic', 'encouraged', 'confident'];
    const negativeWords = ['worried', 'scared', 'anxious', 'concerned', 'afraid', 'negative', 'bad', 'worse', 'hopeless'];
    
    const positiveCount = positiveWords.filter(word => text.includes(word)).length;
    const negativeCount = negativeWords.filter(word => text.includes(word)).length;
    
    if (positiveCount > negativeCount) return 'positive';
    if (negativeCount > positiveCount) return 'negative';
    return 'neutral';
  }

  private calculateConfidence(text: string): number {
    // Simple confidence calculation based on text length and specificity
    const wordCount = text.split(/\s+/).length;
    const specificTerms = this.countSpecificTerms(text);
    
    let confidence = 0.5; // Base confidence
    
    // Adjust based on word count
    if (wordCount >= 5) confidence += 0.1;
    if (wordCount >= 10) confidence += 0.1;
    if (wordCount >= 20) confidence += 0.1;
    
    // Adjust based on specific medical terms
    confidence += specificTerms * 0.05;
    
    return Math.min(confidence, 1.0);
  }

  private extractEmotions(text: string): string[] {
    const emotionMap: { [key: string]: string[] } = {
      'worried': ['worried', 'worry', 'worrying', 'anxious', 'anxiety'],
      'scared': ['scared', 'afraid', 'frightened', 'fearful', 'fear'],
      'confused': ['confused', 'unclear', 'don\'t understand', 'complicated'],
      'hopeful': ['hopeful', 'hope', 'optimistic', 'positive'],
      'determined': ['determined', 'committed', 'ready', 'motivated']
    };

    const emotions: string[] = [];
    
    for (const [emotion, indicators] of Object.entries(emotionMap)) {
      if (indicators.some(indicator => text.includes(indicator))) {
        emotions.push(emotion);
      }
    }

    return emotions;
  }

  private extractKeywords(text: string): string[] {
    const words = text.split(/\s+/);
    const stopWords = new Set([
      'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
      'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the',
      'to', 'was', 'will', 'with', 'i', 'me', 'my', 'you', 'your'
    ]);

    return words
      .filter(word => word.length > 3 && !stopWords.has(word.toLowerCase()))
      .slice(0, 10); // Limit to 10 keywords
  }

  private detectIntent(text: string): string {
    const intentPatterns = {
      'find_trials': ['find', 'search', 'available', 'trials', 'participate', 'join'],
      'doctor_questions': ['ask doctor', 'question', 'what to ask', 'discuss'],
      'eligibility': ['eligible', 'qualify', 'can i', 'criteria'],
      'safety_concerns': ['safe', 'risk', 'side effect', 'worry', 'concerned'],
      'cost_financial': ['cost', 'price', 'free', 'pay', 'expensive'],
      'location_inquiry': ['where', 'location', 'near me', 'close']
    };

    for (const [intent, patterns] of Object.entries(intentPatterns)) {
      if (patterns.some(pattern => text.includes(pattern))) {
        return intent;
      }
    }

    return 'general';
  }

  private assessUrgency(text: string): 'low' | 'medium' | 'high' {
    const highUrgencyWords = ['urgent', 'emergency', 'immediate', 'asap', 'quickly'];
    const mediumUrgencyWords = ['soon', 'when', 'timeline', 'how long'];
    
    if (highUrgencyWords.some(word => text.includes(word))) return 'high';
    if (mediumUrgencyWords.some(word => text.includes(word))) return 'medium';
    return 'low';
  }

  private extractCancerTypes(text: string): string[] {
    return this.cancerTypes.filter(type => text.includes(type));
  }

  private extractTreatments(text: string): string[] {
    return this.treatments.filter(treatment => text.includes(treatment));
  }

  private extractLocations(text: string): string[] {
    return this.locations.filter(location => text.includes(location));
  }

  private extractTimeframes(text: string): string[] {
    const timeframes: string[] = [];
    const timePatterns = [
      /\d+\s*(day|week|month|year)s?/g,
      /next\s*(week|month|year)/g,
      /in\s*\d+\s*(day|week|month|year)s?/g,
      /(immediately|soon|later|eventually)/g
    ];

    for (const pattern of timePatterns) {
      const matches = text.match(pattern);
      if (matches) {
        timeframes.push(...matches);
      }
    }

    return timeframes;
  }

  private extractMedicalConcepts(text: string): string[] {
    const concepts: string[] = [];
    
    // Extract cancer types
    concepts.push(...this.extractCancerTypes(text));
    
    // Extract treatments
    concepts.push(...this.extractTreatments(text));
    
    // Extract other medical terms
    const medicalTerms = [
      'diagnosis', 'prognosis', 'staging', 'grade', 'biomarker',
      'mutation', 'genetic', 'hereditary', 'family history',
      'recurrence', 'metastasis', 'remission', 'survival'
    ];
    
    concepts.push(...medicalTerms.filter(term => text.includes(term)));
    
    return [...new Set(concepts)]; // Remove duplicates
  }

  private extractActionItems(text: string): string[] {
    const actionItems: string[] = [];
    const actionPatterns = [
      /need to ([\w\s]+)/g,
      /should ([\w\s]+)/g,
      /want to ([\w\s]+)/g,
      /plan to ([\w\s]+)/g,
      /going to ([\w\s]+)/g
    ];

    for (const pattern of actionPatterns) {
      const matches = text.match(pattern);
      if (matches) {
        actionItems.push(...matches);
      }
    }

    return actionItems;
  }

  private extractQuestions(text: string): string[] {
    const questions: string[] = [];
    const sentences = text.split(/[.!?]+/);
    
    for (const sentence of sentences) {
      if (sentence.trim().includes('?') || 
          sentence.trim().toLowerCase().startsWith('what ') ||
          sentence.trim().toLowerCase().startsWith('how ') ||
          sentence.trim().toLowerCase().startsWith('when ') ||
          sentence.trim().toLowerCase().startsWith('where ') ||
          sentence.trim().toLowerCase().startsWith('why ') ||
          sentence.trim().toLowerCase().startsWith('can ') ||
          sentence.trim().toLowerCase().startsWith('should ')) {
        questions.push(sentence.trim());
      }
    }

    return questions;
  }

  private extractConcerns(text: string): string[] {
    const concerns: string[] = [];
    const concernPatterns = [
      /worried about ([\w\s]+)/g,
      /concerned about ([\w\s]+)/g,
      /afraid of ([\w\s]+)/g,
      /scared of ([\w\s]+)/g,
      /anxiety about ([\w\s]+)/g
    ];

    for (const pattern of concernPatterns) {
      const matches = text.match(pattern);
      if (matches) {
        concerns.push(...matches);
      }
    }

    return concerns;
  }

  private countSpecificTerms(text: string): number {
    const specificTerms = [
      ...this.cancerTypes,
      ...this.treatments,
      ...Object.values(this.medicalAbbreviations)
    ];

    return specificTerms.filter(term => text.includes(term)).length;
  }
}
