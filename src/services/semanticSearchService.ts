/**
 * Enhanced Semantic Search Service
 * Provides intelligent search capabilities across Q&A data and clinical trials
 */

import { 
  questionsAnswers, 
  semanticRelationships, 
  emotionalContext,
  findTrialsByCondition,
  findTrialsByLocation,
  searchTrials,
  ClinicalTrial,
  QuestionAnswer 
} from '../data/cancerTrialsData';

export interface SearchResult {
  questionAnswer?: QuestionAnswer;
  clinicalTrial?: ClinicalTrial;
  relevanceScore: number;
  confidence: number;
  matchType: 'exact' | 'semantic' | 'keyword' | 'intent' | 'trial';
  matchedTerms: string[];
  reasoning: string;
}

export interface TrialSearchResult {
  trial: ClinicalTrial;
  relevanceScore: number;
  matchReason: string;
  eligibilityMatch?: boolean;
  locationMatch?: boolean;
}

export interface SearchContext {
  userQuery: string;
  conversationHistory: string[];
  emotionalState?: string;
  previousTopics: string[];
  userIntent?: string;
}

export class SemanticSearchService {
  private stopWords = new Set([
    'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from',
    'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the',
    'to', 'was', 'will', 'with', 'would', 'could', 'should', 'can',
    'do', 'does', 'did', 'have', 'had', 'has'
  ]);

  /**
   * Main search function with AI-powered semantic matching
   */
  public async searchQuestions(context: SearchContext): Promise<SearchResult[]> {
    const { userQuery, conversationHistory, previousTopics } = context;
    
    // Normalize and analyze the query
    const normalizedQuery = this.normalizeQuery(userQuery);
    const queryTokens = this.tokenizeQuery(normalizedQuery);
    const detectedIntent = this.detectIntent(userQuery, conversationHistory);
    const emotionalTone = this.detectEmotionalTone(userQuery);
    
    // Get all potential matches
    const allResults: SearchResult[] = [];
    
    // Search Q&A data
    for (const qa of questionsAnswers) {
      const result = this.scoreQuestionAnswer(qa, {
        query: normalizedQuery,
        tokens: queryTokens,
        intent: detectedIntent,
        emotionalTone,
        previousTopics: previousTopics || [],
        conversationHistory: conversationHistory || []
      });
      
      if (result.relevanceScore > 0.1) { // Minimum threshold
        allResults.push(result);
      }
    }

    // Search clinical trials if query is trial-related
    if (this.isTrialRelatedQuery(userQuery)) {
      const trialResults = await this.searchClinicalTrials(context);
      allResults.push(...trialResults);
    }
    
    // Sort by relevance and confidence
    return allResults
      .sort((a, b) => {
        const scoreA = a.relevanceScore * a.confidence;
        const scoreB = b.relevanceScore * b.confidence;
        return scoreB - scoreA;
      })
      .slice(0, 5); // Return top 5 matches
  }

  /**
   * Search for relevant clinical trials
   */
  public async searchClinicalTrials(context: SearchContext): Promise<SearchResult[]> {
    const { userQuery } = context;
    const normalizedQuery = this.normalizeQuery(userQuery);
    const results: SearchResult[] = [];

    // Extract potential cancer types and locations from query
    const cancerTypes = this.extractCancerTypes(normalizedQuery);
    const locations = this.extractLocations(normalizedQuery);
    
    // Search by cancer type
    if (cancerTypes.length > 0) {
      for (const cancerType of cancerTypes) {
        const trials = findTrialsByCondition(cancerType);
        for (const trial of trials) {
          results.push({
            clinicalTrial: trial,
            relevanceScore: 0.9,
            confidence: 0.85,
            matchType: 'trial',
            matchedTerms: [cancerType],
            reasoning: `Found trial for ${cancerType} cancer`
          });
        }
      }
    }

    // Search by location
    if (locations.length > 0) {
      for (const location of locations) {
        const trials = findTrialsByLocation(location);
        for (const trial of trials) {
          results.push({
            clinicalTrial: trial,
            relevanceScore: 0.8,
            confidence: 0.8,
            matchType: 'trial',
            matchedTerms: [location],
            reasoning: `Found trial in ${location}`
          });
        }
      }
    }

    // General trial search
    if (results.length === 0) {
      const trials = searchTrials(normalizedQuery);
      for (const trial of trials) {
        results.push({
          clinicalTrial: trial,
          relevanceScore: 0.7,
          confidence: 0.7,
          matchType: 'trial',
          matchedTerms: ['general search'],
          reasoning: 'General trial search match'
        });
      }
    }

    return results.slice(0, 3); // Return top 3 trial matches
  }

  /**
   * Check if query is trial-related
   */
  private isTrialRelatedQuery(query: string): boolean {
    const trialKeywords = [
      'trial', 'study', 'research', 'available', 'recruiting', 'participating',
      'join', 'enroll', 'participate', 'clinical', 'dublin', 'cork', 'galway',
      'lung cancer', 'breast cancer', 'lymphoma', 'what trials', 'find trial'
    ];
    
    const normalizedQuery = query.toLowerCase();
    return trialKeywords.some(keyword => normalizedQuery.includes(keyword));
  }

  /**
   * Extract cancer types from query
   */
  private extractCancerTypes(query: string): string[] {
    const cancerTypes = ['lung', 'breast', 'lymphoma', 'prostate', 'colon', 'liver', 'brain'];
    const found: string[] = [];
    
    for (const type of cancerTypes) {
      if (query.toLowerCase().includes(type)) {
        found.push(type);
      }
    }
    
    return found;
  }

  /**
   * Extract locations from query
   */
  private extractLocations(query: string): string[] {
    const locations = ['dublin', 'cork', 'galway', 'limerick', 'waterford'];
    const found: string[] = [];
    
    for (const location of locations) {
      if (query.toLowerCase().includes(location)) {
        found.push(location);
      }
    }
    
    return found;
  }

  /**
   * Score a question-answer pair against the search context
   */
  private scoreQuestionAnswer(qa: QuestionAnswer, searchData: {
    query: string;
    tokens: string[];
    intent: string;
    emotionalTone: string;
    previousTopics: string[];
    conversationHistory: string[];
  }): SearchResult {
    let score = 0;
    let matchType: SearchResult['matchType'] = 'keyword';
    const matchedTerms: string[] = [];
    let reasoning = '';

    // 1. Exact phrase matching (highest weight)
    const exactMatches = this.findExactMatches(searchData.query, qa);
    if (exactMatches.length > 0) {
      score += 0.4 * exactMatches.length;
      matchType = 'exact';
      matchedTerms.push(...exactMatches);
      reasoning += `Exact matches found: ${exactMatches.join(', ')}. `;
    }

    // 2. Semantic keyword matching
    const semanticScore = this.calculateSemanticScore(searchData.tokens, qa);
    score += semanticScore.score;
    matchedTerms.push(...semanticScore.matchedTerms);
    reasoning += semanticScore.reasoning;

    // 3. Contextual relevance
    const contextScore = this.calculateContextualScore(searchData, qa);
    score += contextScore.score;
    reasoning += contextScore.reasoning;

    // 4. Category relevance
    const categoryScore = this.calculateCategoryScore(searchData.intent, qa.category);
    score += categoryScore;

    // 5. Emotional tone matching
    const emotionalScore = this.calculateEmotionalScore(searchData.emotionalTone, qa);
    score += emotionalScore;

    // 6. Conversation history relevance
    const historyScore = this.calculateHistoryScore(searchData.conversationHistory, qa);
    score += historyScore;

    // Apply quality modifiers
    score *= qa.confidence; // Use the QA's confidence as a multiplier
    score *= (1 + (qa.priority / 10)); // Boost high-priority questions

    // Determine final match type
    if (semanticScore.score > 0.3 && matchType !== 'exact') {
      matchType = 'semantic';
    }
    if (contextScore.score > 0.2) {
      matchType = 'intent';
    }

    return {
      questionAnswer: qa,
      relevanceScore: Math.min(score, 1.0), // Cap at 1.0
      matchType,
      matchedTerms: [...new Set(matchedTerms)], // Remove duplicates
      confidence: qa.confidence,
      reasoning: reasoning.trim()
    };
  }

  /**
   * Find exact phrase matches
   */
  private findExactMatches(query: string, qa: QuestionAnswer): string[] {
    const matches: string[] = [];
    const queryLower = query.toLowerCase();
    
    // Check against question
    if (qa.question.toLowerCase().includes(queryLower)) {
      matches.push('question');
    }
    
    // Check against keywords
    for (const keyword of qa.keywords) {
      if (queryLower.includes(keyword.toLowerCase()) || keyword.toLowerCase().includes(queryLower)) {
        matches.push(keyword);
      }
    }
    
    return matches;
  }

  /**
   * Calculate semantic similarity score
   */
  private calculateSemanticScore(tokens: string[], qa: QuestionAnswer): {
    score: number;
    matchedTerms: string[];
    reasoning: string;
  } {
    let score = 0;
    const matchedTerms: string[] = [];
    let reasoning = '';

    // Direct keyword matches
    for (const token of tokens) {
      for (const keyword of qa.keywords) {
        if (keyword.toLowerCase().includes(token) || token.includes(keyword.toLowerCase())) {
          score += 0.15;
          matchedTerms.push(keyword);
        }
      }
    }

    // Semantic tag matches
    for (const token of tokens) {
      for (const tag of qa.semanticTags) {
        if (this.semanticSimilarity(token, tag) > 0.7) {
          score += 0.1;
          matchedTerms.push(tag);
        }
      }
    }

    // Synonym matching
    for (const token of tokens) {
      for (const [concept, synonyms] of Object.entries(semanticRelationships.synonyms)) {
        if (synonyms.some(syn => syn.toLowerCase().includes(token) || token.includes(syn.toLowerCase()))) {
          // Check if this concept is relevant to the QA
          if (qa.keywords.some(kw => kw.toLowerCase().includes(concept))) {
            score += 0.12;
            matchedTerms.push(concept);
            reasoning += `Synonym match: ${token} → ${concept}. `;
          }
        }
      }
    }

    // Concept matching
    for (const token of tokens) {
      for (const [concept, related] of Object.entries(semanticRelationships.concepts)) {
        if (related.some(rel => rel.toLowerCase().includes(token) || token.includes(rel.toLowerCase()))) {
          if (qa.semanticTags.includes(concept) || qa.keywords.some(kw => kw.includes(concept))) {
            score += 0.08;
            matchedTerms.push(concept);
            reasoning += `Concept match: ${token} → ${concept}. `;
          }
        }
      }
    }

    return { score, matchedTerms, reasoning };
  }

  /**
   * Calculate contextual relevance score
   */
  private calculateContextualScore(searchData: any, qa: QuestionAnswer): {
    score: number;
    reasoning: string;
  } {
    let score = 0;
    let reasoning = '';

    // Intent matching
    if (searchData.intent && qa.context.includes(searchData.intent)) {
      score += 0.15;
      reasoning += `Intent match: ${searchData.intent}. `;
    }

    // Previous topic continuity
    for (const topic of searchData.previousTopics) {
      if (qa.relatedQuestions.includes(topic) || qa.category === topic) {
        score += 0.1;
        reasoning += `Topic continuity: ${topic}. `;
      }
    }

    // Context relevance
    for (const context of qa.context) {
      if (searchData.conversationHistory.some((msg: string) => 
        msg.toLowerCase().includes(context.toLowerCase()))) {
        score += 0.05;
        reasoning += `Context relevance: ${context}. `;
      }
    }

    return { score, reasoning };
  }

  /**
   * Calculate category relevance score
   */
  private calculateCategoryScore(intent: string, category: string): number {
    const categoryMap: { [key: string]: string[] } = {
      'find_trials': ['participation', 'general'],
      'doctor_questions': ['support', 'process'],
      'eligibility': ['participation'],
      'trial_process': ['process', 'general'],
      'safety_concerns': ['benefits_risks'],
      'cost_financial': ['practical'],
      'emotional_support': ['support'],
    };

    if (categoryMap[intent]?.includes(category)) {
      return 0.1;
    }
    return 0;
  }

  /**
   * Calculate emotional tone score
   */
  private calculateEmotionalScore(emotionalTone: string, qa: QuestionAnswer): number {
    if (!emotionalTone) return 0;

    // Boost supportive answers for concerned users
    if (emotionalTone === 'concerned' && qa.category === 'support') {
      return 0.08;
    }
    
    // Boost practical information for determined users
    if (emotionalTone === 'determined' && qa.category === 'participation') {
      return 0.08;
    }

    return 0;
  }

  /**
   * Calculate conversation history relevance
   */
  private calculateHistoryScore(history: string[], qa: QuestionAnswer): number {
    if (!history.length) return 0;

    const recentHistory = history.slice(-3).join(' ').toLowerCase();
    let score = 0;

    for (const keyword of qa.keywords) {
      if (recentHistory.includes(keyword.toLowerCase())) {
        score += 0.02;
      }
    }

    return Math.min(score, 0.1); // Cap at 0.1
  }

  /**
   * Detect user intent from query and context
   */
  private detectIntent(query: string, _history: string[]): string {
    const queryLower = query.toLowerCase();
    
    const intentPatterns = {
      'find_trials': ['find', 'search', 'available', 'trials', 'participate', 'join'],
      'doctor_questions': ['ask doctor', 'question', 'what to ask', 'discuss'],
      'eligibility': ['eligible', 'qualify', 'can i', 'criteria'],
      'safety_concerns': ['safe', 'risk', 'side effect', 'worry', 'concerned'],
      'cost_financial': ['cost', 'price', 'free', 'pay', 'expensive'],
      'emotional_support': ['scared', 'worried', 'help', 'support', 'confused'],
    };

    for (const [intent, patterns] of Object.entries(intentPatterns)) {
      if (patterns.some(pattern => queryLower.includes(pattern))) {
        return intent;
      }
    }

    return 'general';
  }

  /**
   * Detect emotional tone
   */
  private detectEmotionalTone(query: string): string {
    const queryLower = query.toLowerCase();
    
    for (const [emotion, indicators] of Object.entries(emotionalContext)) {
      if (indicators.some(indicator => queryLower.includes(indicator))) {
        return emotion;
      }
    }

    return 'neutral';
  }

  /**
   * Normalize user query
   */
  private normalizeQuery(query: string): string {
    return query
      .toLowerCase()
      .replace(/[^\w\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /**
   * Tokenize query into meaningful terms
   */
  private tokenizeQuery(query: string): string[] {
    return query
      .split(' ')
      .filter(token => token.length > 2 && !this.stopWords.has(token))
      .map(token => token.trim());
  }

  /**
   * Calculate semantic similarity between two terms
   */
  private semanticSimilarity(term1: string, term2: string): number {
    // Simple Jaccard similarity for now
    const set1 = new Set(term1.split(''));
    const set2 = new Set(term2.split(''));
    const intersection = new Set([...set1].filter(x => set2.has(x)));
    const union = new Set([...set1, ...set2]);
    
    return intersection.size / union.size;
  }

  /**
   * Get related questions based on current question
   */
  public getRelatedQuestions(currentQaId: string, limit: number = 3): QuestionAnswer[] {
    const currentQa = questionsAnswers.find(qa => qa.id === currentQaId);
    if (!currentQa) return [];

    const related = questionsAnswers
      .filter(qa => 
        currentQa.relatedQuestions.includes(qa.id) ||
        qa.category === currentQa.category
      )
      .filter(qa => qa.id !== currentQaId)
      .sort((a, b) => b.priority - a.priority)
      .slice(0, limit);

    return related;
  }

  /**
   * Get suggested follow-up questions
   */
  public getSuggestedQuestions(context: SearchContext): string[] {
    const suggestions = [
      "How do I know if I'm eligible for a trial?",
      "What questions should I ask my doctor?",
      "Are cancer trials safe?",
      "How much do cancer trials cost?",
      "How can I find trials near me?"
    ];

    // Customize based on context
    if (context.userIntent === 'find_trials') {
      return [
        "What are the eligibility criteria?",
        "How do I enroll in a trial?",
        "What trials are available near me?"
      ];
    }

    if (context.emotionalState === 'concerned') {
      return [
        "Are cancer trials safe?",
        "What support is available?",
        "Can I withdraw if needed?"
      ];
    }

    return suggestions.slice(0, 3);
  }
}
