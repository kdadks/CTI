/**
 * Chatbot Integration Service
 * Main orchestrator for the intelligent chatbot workflow
 */

import { ConversationManager, BotResponse } from './conversationManager';
import { AIService, TextAnalysis } from '../utils/aiService';
import { QuestionAnswer } from '../data/cancerTrialsData';

export interface ChatbotConfig {
  enableAIAnalysis: boolean;
  enableContextTracking: boolean;
  enableEmotionalResponse: boolean;
  responseDelay: number;
  maxConversationLength: number;
  debugMode: boolean;
}

export interface ChatbotMessage {
  id: string;
  text: string;
  sender: 'bot' | 'user';
  timestamp: Date;
  suggestions?: string[];
  relatedQuestions?: QuestionAnswer[];
  metadata?: {
    confidence?: number;
    intent?: string;
    emotionalTone?: string;
    processingTime?: number;
    aiAnalysis?: TextAnalysis;
  };
}

export interface ChatbotSession {
  sessionId: string;
  userId?: string;
  messages: ChatbotMessage[];
  isActive: boolean;
  startTime: Date;
  lastActivity: Date;
  context: {
    currentTopic?: string;
    userPreferences: string[];
    conversationGoals: string[];
    satisfactionLevel?: number;
  };
}

export class ChatbotService {
  private conversationManager: ConversationManager;
  private aiService: AIService;
  private config: ChatbotConfig;
  private sessions: Map<string, ChatbotSession> = new Map();

  constructor(config: Partial<ChatbotConfig> = {}) {
    this.config = {
      enableAIAnalysis: true,
      enableContextTracking: true,
      enableEmotionalResponse: true,
      responseDelay: 1000,
      maxConversationLength: 100,
      debugMode: false,
      ...config
    };

    this.conversationManager = new ConversationManager();
    this.aiService = new AIService();
  }

  /**
   * Initialize a new chat session
   */
  public initializeSession(userId?: string): string {
    const sessionId = this.generateSessionId();
    const session: ChatbotSession = {
      sessionId,
      userId,
      messages: [],
      isActive: true,
      startTime: new Date(),
      lastActivity: new Date(),
      context: {
        userPreferences: [],
        conversationGoals: []
      }
    };

    this.sessions.set(sessionId, session);

    // Add welcome message
    const welcomeMessage = this.createWelcomeMessage(session);
    session.messages.push(welcomeMessage);

    if (this.config.debugMode) {
      console.log(`New session initialized: ${sessionId}`);
    }

    return sessionId;
  }

  /**
   * Process user message and generate bot response
   */
  public async processMessage(
    sessionId: string,
    userMessage: string
  ): Promise<ChatbotMessage> {
    const startTime = Date.now();
    const session = this.sessions.get(sessionId);
    
    if (!session || !session.isActive) {
      throw new Error('Invalid or inactive session');
    }

    try {
      // Add user message to session
      const userChatMessage = this.createUserMessage(userMessage, session);
      session.messages.push(userChatMessage);

      // AI analysis of user input
      let aiAnalysis: TextAnalysis | undefined;
      if (this.config.enableAIAnalysis) {
        aiAnalysis = this.aiService.analyzeText(userMessage);
        userChatMessage.metadata = {
          ...userChatMessage.metadata,
          aiAnalysis
        };
      }

      // Process with conversation manager
      const botResponse = await this.conversationManager.processMessage(
        sessionId,
        userMessage,
        session.userId
      );

      // Create bot response message
      const botMessage = this.createBotMessage(botResponse, session);
      
      // Add processing metadata
      const processingTime = Date.now() - startTime;
      botMessage.metadata = {
        ...botMessage.metadata,
        processingTime,
        confidence: botResponse.confidence,
        intent: aiAnalysis?.intent,
        emotionalTone: aiAnalysis?.emotions[0]
      };

      // Add bot message to session
      session.messages.push(botMessage);

      // Update session context
      this.updateSessionContext(session, userMessage, botResponse, aiAnalysis);

      // Clean up old messages if needed
      this.cleanupSessionMessages(session);

      // Update last activity
      session.lastActivity = new Date();

      if (this.config.debugMode) {
        console.log(`Message processed in ${processingTime}ms`, {
          sessionId,
          intent: aiAnalysis?.intent,
          confidence: botResponse.confidence
        });
      }

      return botMessage;

    } catch (error) {
      console.error('Error processing message:', error);
      return this.createErrorMessage(session);
    }
  }

  /**
   * Get session history
   */
  public getSession(sessionId: string): ChatbotSession | undefined {
    return this.sessions.get(sessionId);
  }

  /**
   * Get session messages
   */
  public getMessages(sessionId: string): ChatbotMessage[] {
    const session = this.sessions.get(sessionId);
    return session ? session.messages : [];
  }

  /**
   * End a chat session
   */
  public endSession(sessionId: string): boolean {
    const session = this.sessions.get(sessionId);
    if (session) {
      session.isActive = false;
      session.lastActivity = new Date();
      
      // Add goodbye message
      const goodbyeMessage = this.createGoodbyeMessage(session);
      session.messages.push(goodbyeMessage);
      
      if (this.config.debugMode) {
        console.log(`Session ended: ${sessionId}`);
      }
      
      return true;
    }
    return false;
  }

  /**
   * Get suggested questions for the user
   */
  public getSuggestedQuestions(sessionId: string): string[] {
    const session = this.sessions.get(sessionId);
    if (!session) return [];

    const recentMessages = session.messages.slice(-3);
    const context = recentMessages.map(m => m.text).join(' ');
    
    const suggestions = [
      "What are cancer trials?",
      "How do I find trials for my condition?",
      "What questions should I ask my doctor?",
      "Are cancer trials safe?",
      "How much do trials cost?"
    ];

    // Customize based on conversation context
    if (context.toLowerCase().includes('eligible')) {
      suggestions.unshift("What are the eligibility criteria for trials?");
    }
    
    if (context.toLowerCase().includes('worry') || context.toLowerCase().includes('concern')) {
      suggestions.unshift("What support is available during trials?");
    }

    return suggestions.slice(0, 4);
  }

  /**
   * Analyze conversation satisfaction
   */
  public analyzeConversationSatisfaction(sessionId: string): {
    score: number;
    factors: string[];
    recommendations: string[];
  } {
    const session = this.sessions.get(sessionId);
    if (!session) {
      return { score: 0, factors: [], recommendations: [] };
    }

    let score = 0.5; // Base score
    const factors: string[] = [];
    const recommendations: string[] = [];

    // Analyze message patterns
    const userMessages = session.messages.filter(m => m.sender === 'user');
    const botMessages = session.messages.filter(m => m.sender === 'bot');

    // Factor 1: Response quality (based on confidence scores)
    const avgConfidence = botMessages.reduce((sum, msg) => 
      sum + (msg.metadata?.confidence || 0.5), 0) / botMessages.length;
    score += (avgConfidence - 0.5) * 0.4;
    if (avgConfidence > 0.7) factors.push('High quality responses');
    else if (avgConfidence < 0.4) factors.push('Low confidence responses');

    // Factor 2: Conversation length (engagement)
    const messageRatio = userMessages.length / Math.max(botMessages.length, 1);
    if (messageRatio > 0.8) {
      score += 0.1;
      factors.push('Good user engagement');
    } else if (messageRatio < 0.3) {
      score -= 0.1;
      factors.push('Low user engagement');
      recommendations.push('Improve conversation flow');
    }

    // Factor 3: Emotional progression
    const emotionalProgression = this.analyzeEmotionalProgression(session);
    score += emotionalProgression.score;
    factors.push(...emotionalProgression.factors);

    // Factor 4: Goal achievement
    if (session.context.conversationGoals.length > 0) {
      score += 0.15;
      factors.push('Clear conversation goals identified');
    }

    // Clamp score between 0 and 1
    score = Math.max(0, Math.min(1, score));

    return {
      score,
      factors,
      recommendations
    };
  }

  /**
   * Cleanup inactive sessions
   */
  public cleanupInactiveSessions(maxAge: number = 24 * 60 * 60 * 1000): void {
    const now = new Date().getTime();
    let cleanedCount = 0;

    for (const [sessionId, session] of this.sessions.entries()) {
      if (now - session.lastActivity.getTime() > maxAge) {
        this.sessions.delete(sessionId);
        cleanedCount++;
      }
    }

    if (this.config.debugMode && cleanedCount > 0) {
      console.log(`Cleaned up ${cleanedCount} inactive sessions`);
    }
  }

  // Private helper methods

  private generateSessionId(): string {
    return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private createWelcomeMessage(_session: ChatbotSession): ChatbotMessage {
    const welcomeText = "Hello! I'm your AI assistant for Cancer Trials Ireland. I can help you find clinical trials, answer questions about our research, guide you through the enrollment process, and help you prepare important questions to ask your doctor. How can I assist you today?";
    
    return {
      id: this.generateMessageId(),
      text: welcomeText,
      sender: 'bot',
      timestamp: new Date(),
      suggestions: [
        'Find clinical trials for my condition',
        'Questions to ask my doctor',
        'How do clinical trials work?',
        'Contact information'
      ],
      metadata: {
        confidence: 1.0,
        intent: 'welcome',
        emotionalTone: 'helpful'
      }
    };
  }

  private createUserMessage(text: string, _session: ChatbotSession): ChatbotMessage {
    return {
      id: this.generateMessageId(),
      text,
      sender: 'user',
      timestamp: new Date(),
      metadata: {}
    };
  }

  private createBotMessage(response: BotResponse, _session: ChatbotSession): ChatbotMessage {
    return {
      id: this.generateMessageId(),
      text: response.message,
      sender: 'bot',
      timestamp: new Date(),
      suggestions: response.suggestions,
      relatedQuestions: response.relatedQuestions,
      metadata: {
        confidence: response.confidence
      }
    };
  }

  private createErrorMessage(_session: ChatbotSession): ChatbotMessage {
    return {
      id: this.generateMessageId(),
      text: "I apologize, but I encountered an issue processing your message. Please try asking your question in a different way, or contact the Irish Cancer Society's Cancer Nurseline at 1800 200 700 for immediate assistance.",
      sender: 'bot',
      timestamp: new Date(),
      suggestions: [
        'Try rephrasing your question',
        'Contact Cancer Nurseline: 1800 200 700',
        'Start over'
      ],
      metadata: {
        confidence: 0.0,
        intent: 'error',
        emotionalTone: 'apologetic'
      }
    };
  }

  private createGoodbyeMessage(_session: ChatbotSession): ChatbotMessage {
    return {
      id: this.generateMessageId(),
      text: "Thank you for using Cancer Trials Ireland's AI assistant. I hope I was able to help you today. If you have more questions in the future, feel free to reach out. Remember, you can always contact the Irish Cancer Society's Cancer Nurseline at 1800 200 700. Take care!",
      sender: 'bot',
      timestamp: new Date(),
      suggestions: [
        'Start new conversation',
        'Contact Cancer Nurseline: 1800 200 700',
        'Visit cancer.ie'
      ],
      metadata: {
        confidence: 1.0,
        intent: 'goodbye',
        emotionalTone: 'supportive'
      }
    };
  }

  private generateMessageId(): string {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private updateSessionContext(
    session: ChatbotSession,
    userMessage: string,
    _botResponse: BotResponse,
    aiAnalysis?: TextAnalysis
  ): void {
    // Update current topic
    if (aiAnalysis?.intent && aiAnalysis.intent !== 'general') {
      session.context.currentTopic = aiAnalysis.intent;
    }

    // Track user preferences based on repeated topics
    if (aiAnalysis?.keywords) {
      session.context.userPreferences.push(...aiAnalysis.keywords);
      // Keep only recent preferences
      session.context.userPreferences = session.context.userPreferences.slice(-20);
    }

    // Identify conversation goals
    if (userMessage.toLowerCase().includes('find') || userMessage.toLowerCase().includes('search')) {
      if (!session.context.conversationGoals.includes('find_information')) {
        session.context.conversationGoals.push('find_information');
      }
    }

    if (userMessage.toLowerCase().includes('doctor') || userMessage.toLowerCase().includes('ask')) {
      if (!session.context.conversationGoals.includes('prepare_consultation')) {
        session.context.conversationGoals.push('prepare_consultation');
      }
    }
  }

  private cleanupSessionMessages(session: ChatbotSession): void {
    if (session.messages.length > this.config.maxConversationLength) {
      // Keep the first message (welcome) and the most recent messages
      const keepFirst = 1;
      const keepRecent = this.config.maxConversationLength - keepFirst - 1;
      
      session.messages = [
        ...session.messages.slice(0, keepFirst),
        ...session.messages.slice(-keepRecent)
      ];
    }
  }

  private analyzeEmotionalProgression(session: ChatbotSession): {
    score: number;
    factors: string[];
  } {
    const userMessages = session.messages.filter(m => m.sender === 'user');
    if (userMessages.length < 2) {
      return { score: 0, factors: [] };
    }

    let score = 0;
    const factors: string[] = [];

    // Analyze if emotional tone improved over conversation
    const firstMessage = userMessages[0];
    const lastMessage = userMessages[userMessages.length - 1];

    const firstTone = firstMessage.metadata?.emotionalTone;
    const lastTone = lastMessage.metadata?.emotionalTone;

    if (firstTone === 'concerned' && lastTone !== 'concerned') {
      score += 0.2;
      factors.push('User concerns addressed');
    }

    if (firstTone === 'confused' && lastTone !== 'confused') {
      score += 0.15;
      factors.push('User confusion resolved');
    }

    if (lastTone === 'hopeful' || lastTone === 'determined') {
      score += 0.1;
      factors.push('Positive emotional outcome');
    }

    return { score, factors };
  }
}
