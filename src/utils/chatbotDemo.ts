/**
 * Demo Script for Testing the Intelligent Chatbot Workflow
 * This file demonstrates the capabilities of the AI-powered data layer
 */

import { ChatbotService } from '../services/chatbotService';
import { SemanticSearchService } from '../services/semanticSearchService';
import { AIService } from '../utils/aiService';

// Demo scenarios to test different aspects of the system
const demoScenarios = [
  {
    name: "Concerned First-time Visitor",
    messages: [
      "I'm really scared about cancer trials, are they safe?",
      "I have lung cancer, what trials might be available?",
      "What questions should I ask my doctor?",
      "Can I withdraw if I change my mind?"
    ]
  },
  {
    name: "Determined Patient Seeking Trials",
    messages: [
      "I want to find clinical trials for breast cancer in Dublin",
      "What are the eligibility criteria?",
      "How do I enroll in a trial?",
      "Do trials cost money?"
    ]
  },
  {
    name: "Information Gathering for Family Member",
    messages: [
      "My mother has been diagnosed with cancer, how do trials work?",
      "What support is available for trial participants?",
      "How long do trials typically last?",
      "What happens with the results?"
    ]
  },
  {
    name: "Doctor Consultation Preparation",
    messages: [
      "I need help preparing questions for my oncologist",
      "What should I ask about trial safety?",
      "How do I know if a trial is right for me?",
      "Can you help me organize my questions by topic?"
    ]
  }
];

// Test individual components
async function testAIService() {
  console.log('\n=== Testing AI Service ===\n');
  
  const aiService = new AIService();
  const testTexts = [
    "I'm really worried about clinical trial safety",
    "Looking for lung cancer trials in Dublin",
    "What questions should I ask my doctor about ca trials?",
    "Need urgent info about breast cancer treatment options"
  ];

  for (const text of testTexts) {
    console.log(`Input: "${text}"`);
    
    const analysis = aiService.analyzeText(text);
    console.log(`  Sentiment: ${analysis.sentiment} (${analysis.confidence})`);
    console.log(`  Intent: ${analysis.intent}`);
    console.log(`  Emotions: ${analysis.emotions.join(', ')}`);
    console.log(`  Urgency: ${analysis.urgency}`);
    console.log(`  Entities: Cancer=${analysis.entities.cancerTypes.join(', ')}, Locations=${analysis.entities.locations.join(', ')}`);
    
    const normalized = aiService.normalizeText(text);
    if (normalized.corrections.length > 0) {
      console.log(`  Corrections: ${normalized.corrections.join(', ')}`);
    }
    if (Object.keys(normalized.expandedAbbreviations).length > 0) {
      console.log(`  Expanded: ${Object.entries(normalized.expandedAbbreviations).map(([k,v]) => `${k}→${v}`).join(', ')}`);
    }
    
    console.log('');
  }
}

async function testSemanticSearch() {
  console.log('\n=== Testing Semantic Search ===\n');
  
  const searchService = new SemanticSearchService();
  const testQueries = [
    "Are cancer trials safe?",
    "How much do trials cost?",
    "lung cancer dublin",
    "questions for my doctor",
    "worried about side effects"
  ];

  for (const query of testQueries) {
    console.log(`Query: "${query}"`);
    
    const results = await searchService.searchQuestions({
      userQuery: query,
      conversationHistory: [],
      previousTopics: [],
      userIntent: 'general'
    });

    results.slice(0, 3).forEach((result, index) => {
      console.log(`  ${index + 1}. [${(result.relevanceScore * 100).toFixed(1)}%] ${result.questionAnswer.question}`);
      console.log(`     Match Type: ${result.matchType}, Confidence: ${(result.confidence * 100).toFixed(1)}%`);
      if (result.reasoning) {
        console.log(`     Reasoning: ${result.reasoning}`);
      }
    });
    
    console.log('');
  }
}

async function testFullConversations() {
  console.log('\n=== Testing Full Conversations ===\n');
  
  const chatbot = new ChatbotService({
    enableAIAnalysis: true,
    enableContextTracking: true,
    enableEmotionalResponse: true,
    debugMode: true
  });

  for (const scenario of demoScenarios) {
    console.log(`\n--- ${scenario.name} ---\n`);
    
    const sessionId = chatbot.initializeSession();
    let messageCount = 0;

    for (const userMessage of scenario.messages) {
      messageCount++;
      console.log(`User ${messageCount}: ${userMessage}`);
      
      const response = await chatbot.processMessage(sessionId, userMessage);
      console.log(`Bot ${messageCount}: ${response.text}`);
      
      if (response.suggestions && response.suggestions.length > 0) {
        console.log(`Suggestions: ${response.suggestions.join(' | ')}`);
      }
      
      if (response.relatedQuestions && response.relatedQuestions.length > 0) {
        console.log(`Related: ${response.relatedQuestions.map(q => q.question).slice(0, 2).join(' | ')}`);
      }
      
      console.log(`Confidence: ${response.metadata?.confidence ? (response.metadata.confidence * 100).toFixed(1) : 'N/A'}%\n`);
    }

    // Analyze conversation quality
    const satisfaction = chatbot.analyzeConversationSatisfaction(sessionId);
    console.log(`Conversation Quality Score: ${(satisfaction.score * 100).toFixed(1)}%`);
    console.log(`Factors: ${satisfaction.factors.join(', ')}`);
    if (satisfaction.recommendations.length > 0) {
      console.log(`Recommendations: ${satisfaction.recommendations.join(', ')}`);
    }
    
    chatbot.endSession(sessionId);
    console.log('\n' + '='.repeat(60));
  }
}

async function testErrorHandling() {
  console.log('\n=== Testing Error Handling ===\n');
  
  const chatbot = new ChatbotService();
  const sessionId = chatbot.initializeSession();

  const problematicInputs = [
    "", // Empty input
    "   ", // Whitespace only
    "a", // Too short
    "blah blah nonsensical medical jargon xyz", // Nonsensical
    "🤔🤔🤔", // Emoji only
    "URGENT EMERGENCY HELP NOW!!!", // High urgency
  ];

  for (const input of problematicInputs) {
    console.log(`Input: "${input}"`);
    try {
      const response = await chatbot.processMessage(sessionId, input);
      console.log(`Response: ${response.text.substring(0, 100)}...`);
      console.log(`Confidence: ${response.metadata?.confidence ? (response.metadata.confidence * 100).toFixed(1) : 'N/A'}%\n`);
    } catch (error) {
      console.log(`Error: ${error}\n`);
    }
  }
}

async function testPerformance() {
  console.log('\n=== Testing Performance ===\n');
  
  const chatbot = new ChatbotService();
  const sessionId = chatbot.initializeSession();
  
  const testMessage = "I'm looking for lung cancer trials in Dublin and worried about safety";
  const iterations = 10;
  
  console.log(`Running ${iterations} iterations of: "${testMessage}"`);
  
  const times: number[] = [];
  
  for (let i = 0; i < iterations; i++) {
    const start = Date.now();
    await chatbot.processMessage(sessionId, testMessage);
    const end = Date.now();
    times.push(end - start);
  }
  
  const avgTime = times.reduce((sum, time) => sum + time, 0) / times.length;
  const minTime = Math.min(...times);
  const maxTime = Math.max(...times);
  
  console.log(`Average response time: ${avgTime.toFixed(1)}ms`);
  console.log(`Min response time: ${minTime}ms`);
  console.log(`Max response time: ${maxTime}ms`);
  console.log(`Standard deviation: ${Math.sqrt(times.reduce((sum, time) => sum + Math.pow(time - avgTime, 2), 0) / times.length).toFixed(1)}ms`);
}

// Main demo function
export async function runChatbotDemo() {
  console.log('🤖 Cancer Trials AI Chatbot - Intelligent Data Layer Demo');
  console.log('='.repeat(60));
  
  try {
    await testAIService();
    await testSemanticSearch();
    await testFullConversations();
    await testErrorHandling();
    await testPerformance();
    
    console.log('\n✅ Demo completed successfully!');
    console.log('\nKey Features Demonstrated:');
    console.log('• AI-powered text analysis and normalization');
    console.log('• Intelligent semantic search with confidence scoring');
    console.log('• Context-aware conversation management');
    console.log('• Emotional state detection and response adaptation');
    console.log('• Robust error handling and fallback responses');
    console.log('• Performance optimization and monitoring');
    
  } catch (error) {
    console.error('\n❌ Demo failed:', error);
  }
}

// Helper function to run individual tests
export const demoComponents = {
  aiService: testAIService,
  semanticSearch: testSemanticSearch,
  conversations: testFullConversations,
  errorHandling: testErrorHandling,
  performance: testPerformance
};

// Export for use in development
export default runChatbotDemo;
