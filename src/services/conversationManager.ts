/**
 * Conversation Manager Service
 * Manages conversation flow, context, and intelligent responses
 */

import { SemanticSearchService, SearchResult, SearchContext } from './semanticSearchService';
import { QuestionAnswer, ClinicalTrial } from '../data/cancerTrialsData';

export interface ConversationState {
  id: string;
  userId?: string;
  messages: ConversationMessage[];
  topics: string[];
  userIntent: string;
  emotionalState: string;
  lastActivity: Date;
  context: {
    currentTopic?: string;
    followUpSuggestions: string[];
    hasSeenWelcome: boolean;
    userInterests: string[];
    concernsExpressed: string[];
  };
}

export interface ConversationMessage {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  metadata?: {
    intent?: string;
    confidence?: number;
    searchResults?: SearchResult[];
    relatedQuestions?: QuestionAnswer[];
    emotionalTone?: string;
  };
}

export interface BotResponse {
  message: string;
  suggestions: string[];
  relatedQuestions: QuestionAnswer[];
  confidence: number;
  source: string;
  followUpActions?: string[];
}

export class ConversationManager {
  private semanticSearch: SemanticSearchService;
  private conversations: Map<string, ConversationState> = new Map();

  constructor() {
    this.semanticSearch = new SemanticSearchService();
  }

  /**
   * Process user message and generate intelligent response
   */
  public async processMessage(
    conversationId: string,
    userMessage: string,
    userId?: string
  ): Promise<BotResponse> {
    // Get or create conversation state
    let conversation = this.conversations.get(conversationId);
    if (!conversation) {
      conversation = this.createNewConversation(conversationId, userId);
    }

    // Add user message to conversation
    this.addMessage(conversation, userMessage, 'user');
    
    // Analyze user input
    const analysis = this.analyzeUserInput(userMessage, conversation);
    
    // Update conversation context
    this.updateConversationContext(conversation, analysis);
    
    // Search for relevant answers
    const searchContext: SearchContext = {
      userQuery: userMessage,
      conversationHistory: conversation.messages.slice(-5).map(m => m.content),
      emotionalState: analysis.emotionalState,
      previousTopics: conversation.topics,
      userIntent: analysis.intent
    };

    const searchResults = await this.semanticSearch.searchQuestions(searchContext);
    
    // Generate response
    const response = this.generateResponse(searchResults, analysis, conversation);
    
    // Add bot response to conversation
    const botMsg = this.addMessage(conversation, response.message, 'bot');
    botMsg.metadata = {
      intent: analysis.intent,
      confidence: response.confidence,
      searchResults: searchResults,
      relatedQuestions: response.relatedQuestions,
      emotionalTone: analysis.emotionalState
    };

    // Update conversation state
    conversation.lastActivity = new Date();
    this.conversations.set(conversationId, conversation);

    return response;
  }

  /**
   * Create new conversation state
   */
  private createNewConversation(id: string, userId?: string): ConversationState {
    return {
      id,
      userId,
      messages: [],
      topics: [],
      userIntent: 'general',
      emotionalState: 'neutral',
      lastActivity: new Date(),
      context: {
        followUpSuggestions: [],
        hasSeenWelcome: false,
        userInterests: [],
        concernsExpressed: []
      }
    };
  }

  /**
   * Add message to conversation
   */
  private addMessage(
    conversation: ConversationState,
    content: string,
    sender: 'user' | 'bot'
  ): ConversationMessage {
    const message: ConversationMessage = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      content,
      sender,
      timestamp: new Date()
    };

    conversation.messages.push(message);
    return message;
  }

  /**
   * Analyze user input for intent, emotion, and context
   */
  private analyzeUserInput(message: string, conversation: ConversationState): {
    intent: string;
    emotionalState: string;
    keywords: string[];
    urgency: 'low' | 'medium' | 'high';
    complexity: 'simple' | 'moderate' | 'complex';
  } {
    
    // Detect intent
    const intent = this.detectIntent(message);
    
    // Detect emotional state
    const emotionalState = this.detectEmotionalState(message);
    
    // Extract keywords
    const keywords = this.extractKeywords(message);
    
    // Assess urgency
    const urgency = this.assessUrgency(message);
    
    // Assess complexity
    const complexity = this.assessComplexity(message, conversation);

    return {
      intent,
      emotionalState,
      keywords,
      urgency,
      complexity
    };
  }

  /**
   * Update conversation context based on analysis
   */
  private updateConversationContext(
    conversation: ConversationState,
    analysis: any
  ): void {
    // Update intent and emotional state
    conversation.userIntent = analysis.intent;
    conversation.emotionalState = analysis.emotionalState;
    
    // Add to topics if new
    if (!conversation.topics.includes(analysis.intent)) {
      conversation.topics.push(analysis.intent);
    }
    
    // Track user interests
    if (analysis.keywords.length > 0) {
      conversation.context.userInterests.push(...analysis.keywords);
      // Keep only recent interests (last 10)
      conversation.context.userInterests = conversation.context.userInterests.slice(-10);
    }
    
    // Track concerns
    if (analysis.emotionalState === 'concerned' || analysis.urgency === 'high') {
      conversation.context.concernsExpressed.push(analysis.intent);
    }
  }

  /**
   * Generate intelligent response based on search results and context
   */
  private generateResponse(
    searchResults: SearchResult[],
    analysis: any,
    conversation: ConversationState
  ): BotResponse {
    if (searchResults.length === 0) {
      return this.generateFallbackResponse(analysis, conversation);
    }

    const bestMatch = searchResults[0];
    
    // Handle clinical trial results
    if (bestMatch.clinicalTrial) {
      return this.generateTrialResponse(bestMatch, searchResults, analysis, conversation);
    }
    
    // Handle Q&A results
    if (bestMatch.questionAnswer) {
      const response = this.adaptResponseToContext(bestMatch, analysis, conversation);
      
      // Get related questions
      const relatedQuestions = this.semanticSearch.getRelatedQuestions(
        bestMatch.questionAnswer.id,
        3
      );
      
      // Generate suggestions
      const suggestions = this.generateSuggestions(searchResults, analysis, conversation);

      return {
        message: response,
        suggestions,
        relatedQuestions,
        confidence: bestMatch.relevanceScore,
        source: bestMatch.questionAnswer.id,
        followUpActions: this.generateFollowUpActions(analysis, conversation)
      };
    }

    return this.generateFallbackResponse(analysis, conversation);
  }

  /**
   * Generate response for clinical trial results
   */
  private generateTrialResponse(
    bestMatch: SearchResult,
    searchResults: SearchResult[],
    analysis: any,
    conversation: ConversationState
  ): BotResponse {
    const trial = bestMatch.clinicalTrial!;
    
    let response = `I found a relevant clinical trial for you:\n\n`;
    response += `**${trial.title}**\n`;
    response += `📍 Location: ${trial.location}\n`;
    response += `📋 Phase: ${trial.phase}\n`;
    response += `🎯 Condition: ${trial.condition}\n`;
    response += `👥 Enrollment: ${trial.participants}/${trial.maxParticipants} participants\n`;
    response += `⭐ Rating: ${trial.rating}/5\n\n`;
    response += `${trial.description}\n\n`;
    
    if (trial.contact) {
      response += `**Contact Information:**\n`;
      response += `👨‍⚕️ Coordinator: ${trial.contact.coordinatorName}\n`;
      response += `📞 Phone: ${trial.contact.phone}\n`;
      response += `✉️ Email: ${trial.contact.email}\n\n`;
    }
    
    response += `Status: **${trial.status.charAt(0).toUpperCase() + trial.status.slice(1)}**`;
    
    // Generate suggestions based on trial information
    const suggestions = [
      "Tell me about eligibility criteria",
      "What are the benefits and risks?",
      "How do I contact the trial coordinator?",
      "Are there other trials available?"
    ];

    // Get related Q&A from search results
    const relatedQuestions = searchResults
      .filter(result => result.questionAnswer)
      .map(result => result.questionAnswer!)
      .slice(0, 3);

    return {
      message: response,
      suggestions: suggestions,
      relatedQuestions: relatedQuestions,
      confidence: bestMatch.confidence,
      source: `clinical_trial_${trial.id}`,
      followUpActions: ['contact_coordinator', 'check_eligibility', 'find_similar_trials']
    };
  }

  /**
   * Adapt response to user's emotional state and context
   */
  private adaptResponseToContext(
    searchResult: SearchResult,
    analysis: any,
    conversation: ConversationState
  ): string {
    if (!searchResult.questionAnswer) {
      return "I'm sorry, I couldn't find a specific answer to your question.";
    }
    
    let response = searchResult.questionAnswer.answer;
    
    // Add empathetic opening for concerned users
    if (analysis.emotionalState === 'concerned') {
      response = "I understand this can be overwhelming. " + response;
    }
    
    // Add encouraging note for determined users
    if (analysis.emotionalState === 'determined') {
      response = "It's great that you're taking an active role in your care. " + response;
    }
    
    // Add clarification for confused users
    if (analysis.emotionalState === 'confused') {
      response = "Let me help clarify this for you. " + response;
    }
    
    // Add supportive closing for high urgency
    if (analysis.urgency === 'high') {
      response += "\n\nIf you need immediate assistance, please contact the Irish Cancer Society's Cancer Nurseline at 1800 200 700.";
    }
    
    // Personalize based on conversation history
    if (conversation.context.concernsExpressed.length > 0) {
      response += "\n\nI'm here to help address any concerns you might have.";
    }

    return response;
  }

  /**
   * Generate contextual suggestions
   */
  private generateSuggestions(
    searchResults: SearchResult[],
    analysis: any,
    _conversation: ConversationState
  ): string[] {
    const suggestions: string[] = [];
    
    // Add related topics from search results
    if (searchResults.length > 1 && searchResults[1].questionAnswer) {
      suggestions.push(searchResults[1].questionAnswer.question);
    }
    
    // Context-based suggestions
    switch (analysis.intent) {
      case 'find_trials':
        suggestions.push(
          "What are the eligibility criteria?",
          "How do I talk to my doctor about trials?"
        );
        break;
      case 'safety_concerns':
        suggestions.push(
          "What support is available during trials?",
          "Can I withdraw from a trial?"
        );
        break;
      case 'eligibility':
        suggestions.push(
          "How do I find trials near me?",
          "What questions should I ask my doctor?"
        );
        break;
      default:
        suggestions.push(
          "Tell me more about cancer trials",
          "How can I get more information?"
        );
    }
    
    // Emotional state suggestions
    if (analysis.emotionalState === 'concerned') {
      suggestions.push("What support resources are available?");
    }
    
    return suggestions.slice(0, 3); // Limit to 3 suggestions
  }

  /**
   * Generate follow-up actions
   */
  private generateFollowUpActions(
    analysis: any,
    _conversation: ConversationState
  ): string[] {
    const actions: string[] = [];
    
    if (analysis.intent === 'find_trials') {
      actions.push("search_trials", "contact_coordinator");
    }
    
    if (analysis.intent === 'doctor_questions') {
      actions.push("generate_question_list", "schedule_consultation");
    }
    
    if (analysis.urgency === 'high') {
      actions.push("priority_contact", "immediate_support");
    }
    
    return actions;
  }

  /**
   * Generate fallback response when no good matches found
   */
  private generateFallbackResponse(_analysis: any, _conversation: ConversationState): BotResponse {
    const fallbackMessages = [
      "I'm not sure I fully understand your question about cancer trials. Could you provide a bit more detail?",
      "Let me help you find the information you need. Could you rephrase your question?",
      "I want to make sure I give you the most accurate information. Could you be more specific about what you'd like to know?"
    ];
    
    const message = fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)];
    
    return {
      message,
      suggestions: [
        "What are cancer trials?",
        "How do I find trials for my condition?",
        "What questions should I ask my doctor?",
        "Contact the Cancer Nurseline: 1800 200 700"
      ],
      relatedQuestions: [],
      confidence: 0.3,
      source: 'fallback',
      followUpActions: ['clarification_needed']
    };
  }

  /**
   * Helper methods for analysis
   */
  private detectIntent(message: string): string {
    const messageLower = message.toLowerCase();
    
    const patterns = {
      'find_trials': ['find', 'search', 'available', 'trials', 'participate', 'join', 'enroll'],
      'doctor_questions': ['ask doctor', 'question', 'what to ask', 'discuss with doctor'],
      'eligibility': ['eligible', 'qualify', 'can i', 'criteria', 'requirements'],
      'safety_concerns': ['safe', 'risk', 'side effect', 'worry', 'concerned', 'danger'],
      'cost_financial': ['cost', 'price', 'free', 'pay', 'expensive', 'money'],
      'emotional_support': ['scared', 'worried', 'help', 'support', 'confused', 'overwhelmed'],
      'location_inquiry': ['where', 'location', 'near me', 'close', 'dublin', 'cork', 'galway'],
      'trial_process': ['how', 'work', 'process', 'procedure', 'what happens', 'steps']
    };

    for (const [intent, keywords] of Object.entries(patterns)) {
      if (keywords.some(keyword => messageLower.includes(keyword))) {
        return intent;
      }
    }

    return 'general';
  }

  private detectEmotionalState(message: string): string {
    const messageLower = message.toLowerCase();
    
    const emotionalIndicators = {
      'concerned': ['worried', 'scared', 'anxious', 'nervous', 'afraid', 'concerned'],
      'confused': ['confused', 'don\'t understand', 'unclear', 'complicated', 'overwhelmed'],
      'determined': ['ready', 'want to', 'need to', 'determined', 'committed'],
      'hopeful': ['hope', 'optimistic', 'positive', 'encouraged', 'looking forward']
    };

    for (const [emotion, indicators] of Object.entries(emotionalIndicators)) {
      if (indicators.some(indicator => messageLower.includes(indicator))) {
        return emotion;
      }
    }

    return 'neutral';
  }

  private extractKeywords(message: string): string[] {
    const words = message.toLowerCase().split(/\s+/);
    const stopWords = new Set(['a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'he', 'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the', 'to', 'was', 'will', 'with']);
    
    return words
      .filter(word => word.length > 3 && !stopWords.has(word))
      .slice(0, 5); // Limit to 5 keywords
  }

  private assessUrgency(message: string): 'low' | 'medium' | 'high' {
    const messageLower = message.toLowerCase();
    
    const highUrgencyIndicators = ['urgent', 'emergency', 'immediate', 'asap', 'quickly', 'soon as possible'];
    const mediumUrgencyIndicators = ['soon', 'when', 'how long', 'timeline'];
    
    if (highUrgencyIndicators.some(indicator => messageLower.includes(indicator))) {
      return 'high';
    }
    
    if (mediumUrgencyIndicators.some(indicator => messageLower.includes(indicator))) {
      return 'medium';
    }
    
    return 'low';
  }

  private assessComplexity(message: string, conversation: ConversationState): 'simple' | 'moderate' | 'complex' {
    const wordCount = message.split(/\s+/).length;
    const questionCount = (message.match(/\?/g) || []).length;
    const topicCount = conversation.topics.length;
    
    if (wordCount > 30 || questionCount > 2 || topicCount > 3) {
      return 'complex';
    }
    
    if (wordCount > 15 || questionCount > 1 || topicCount > 1) {
      return 'moderate';
    }
    
    return 'simple';
  }

  /**
   * Get conversation history
   */
  public getConversation(conversationId: string): ConversationState | undefined {
    return this.conversations.get(conversationId);
  }

  /**
   * Clear old conversations (cleanup)
   */
  public cleanupOldConversations(maxAge: number = 24 * 60 * 60 * 1000): void {
    const now = new Date().getTime();
    
    for (const [id, conversation] of this.conversations.entries()) {
      if (now - conversation.lastActivity.getTime() > maxAge) {
        this.conversations.delete(id);
      }
    }
  }
}
