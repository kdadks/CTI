/**
 * Integration Guide: How to Use the Intelligent Cancer Trials Chatbot
 * 
 * This file demonstrates how to integrate the AI-powered chatbot
 * into your React application and customize its behavior.
 */

import React from 'react';
import EnhancedChatBot from '../components/features/EnhancedChatBot';
import { ChatbotService } from '../services/chatbotService';
import { runChatbotDemo } from '../utils/chatbotDemo';

// Example 1: Basic Integration
// Simply add the EnhancedChatBot component to your page
export const BasicExample: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-center py-8">
        Cancer Trials Information Portal
      </h1>
      
      {/* Your existing page content */}
      <div className="max-w-4xl mx-auto px-4">
        <p className="text-lg text-gray-700 mb-8">
          Welcome to our cancer trials information portal. Our AI assistant
          is available to help you find clinical trials, answer questions,
          and guide you through the process.
        </p>
      </div>
      
      {/* Enhanced Chatbot - positioned fixed in bottom right */}
      <EnhancedChatBot />
    </div>
  );
};

// Example 2: Programmatic Chatbot Usage
// Use the ChatbotService directly for custom implementations
export const ProgrammaticExample: React.FC = () => {
  const [messages, setMessages] = React.useState<string[]>([]);
  const [sessionId, setSessionId] = React.useState<string>('');
  const chatbotRef = React.useRef<ChatbotService | null>(null);

  React.useEffect(() => {
    // Initialize chatbot service
    chatbotRef.current = new ChatbotService({
      enableAIAnalysis: true,
      enableContextTracking: true,
      enableEmotionalResponse: true,
      debugMode: process.env.NODE_ENV === 'development'
    });

    // Start session
    const id = chatbotRef.current.initializeSession('user123');
    setSessionId(id);
  }, []);

  const handleSendMessage = async (userMessage: string) => {
    if (!chatbotRef.current || !sessionId) return;

    try {
      const response = await chatbotRef.current.processMessage(sessionId, userMessage);
      setMessages(prev => [
        ...prev,
        `User: ${userMessage}`,
        `Bot: ${response.text}`
      ]);
    } catch (error) {
      console.error('Error processing message:', error);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Custom Chatbot Integration</h2>
      
      <div className="bg-white border rounded-lg p-4 h-64 overflow-y-auto mb-4">
        {messages.map((msg, index) => (
          <div key={index} className="mb-2">
            <span className={msg.startsWith('User:') ? 'text-blue-600' : 'text-gray-800'}>
              {msg}
            </span>
          </div>
        ))}
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={() => handleSendMessage("What are cancer trials?")}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Ask about trials
        </button>
        <button
          onClick={() => handleSendMessage("I'm worried about safety")}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Express concern
        </button>
        <button
          onClick={() => handleSendMessage("Find lung cancer trials in Dublin")}
          className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
        >
          Find specific trials
        </button>
      </div>
    </div>
  );
};

// Example 3: Custom Configuration
export const CustomConfigExample: React.FC = () => {
  const [config, setConfig] = React.useState({
    enableAIAnalysis: true,
    enableContextTracking: true,
    enableEmotionalResponse: true,
    responseDelay: 1000,
    debugMode: false
  });

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Chatbot Configuration</h2>
      
      <div className="bg-white border rounded-lg p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Configuration Options</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={config.enableAIAnalysis}
              onChange={(e) => setConfig(prev => ({ ...prev, enableAIAnalysis: e.target.checked }))}
              className="mr-2"
            />
            Enable AI Analysis
          </label>
          
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={config.enableContextTracking}
              onChange={(e) => setConfig(prev => ({ ...prev, enableContextTracking: e.target.checked }))}
              className="mr-2"
            />
            Enable Context Tracking
          </label>
          
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={config.enableEmotionalResponse}
              onChange={(e) => setConfig(prev => ({ ...prev, enableEmotionalResponse: e.target.checked }))}
              className="mr-2"
            />
            Enable Emotional Response
          </label>
          
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={config.debugMode}
              onChange={(e) => setConfig(prev => ({ ...prev, debugMode: e.target.checked }))}
              className="mr-2"
            />
            Debug Mode
          </label>
        </div>
        
        <div className="mt-4">
          <label className="block">
            Response Delay (ms):
            <input
              type="number"
              value={config.responseDelay}
              onChange={(e) => setConfig(prev => ({ ...prev, responseDelay: parseInt(e.target.value) }))}
              className="ml-2 border rounded px-2 py-1"
              min="0"
              max="5000"
            />
          </label>
        </div>
      </div>
      
      <div className="bg-gray-100 rounded-lg p-4">
        <pre className="text-sm overflow-x-auto">
          {JSON.stringify(config, null, 2)}
        </pre>
      </div>
    </div>
  );
};

// Example 4: Analytics and Monitoring
export const AnalyticsExample: React.FC = () => {
  const [analytics, setAnalytics] = React.useState<any>(null);

  const runAnalytics = async () => {
    const chatbot = new ChatbotService({ debugMode: true });
    const id = chatbot.initializeSession();

    // Simulate a conversation
    await chatbot.processMessage(id, "I'm worried about cancer trial safety");
    await chatbot.processMessage(id, "What trials are available for lung cancer?");
    await chatbot.processMessage(id, "How do I talk to my doctor about this?");

    // Get analytics
    const satisfaction = chatbot.analyzeConversationSatisfaction(id);
    const session = chatbot.getSession(id);
    
    setAnalytics({
      satisfaction,
      session: {
        messageCount: session?.messages.length || 0,
        isActive: session?.isActive || false,
        startTime: session?.startTime?.toISOString() || '',
        conversationGoals: session?.context.conversationGoals || []
      }
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Conversation Analytics</h2>
      
      <button
        onClick={runAnalytics}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 mb-6"
      >
        Run Sample Conversation & Analyze
      </button>
      
      {analytics && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-3">Satisfaction Analysis</h3>
            <div className="space-y-2">
              <div>
                <span className="font-medium">Score: </span>
                <span className={`font-bold ${
                  analytics.satisfaction.score > 0.7 ? 'text-green-600' :
                  analytics.satisfaction.score > 0.4 ? 'text-yellow-600' : 'text-red-600'
                }`}>
                  {(analytics.satisfaction.score * 100).toFixed(1)}%
                </span>
              </div>
              <div>
                <span className="font-medium">Factors: </span>
                <ul className="list-disc list-inside text-sm">
                  {analytics.satisfaction.factors.map((factor: string, index: number) => (
                    <li key={index}>{factor}</li>
                  ))}
                </ul>
              </div>
              {analytics.satisfaction.recommendations.length > 0 && (
                <div>
                  <span className="font-medium">Recommendations: </span>
                  <ul className="list-disc list-inside text-sm">
                    {analytics.satisfaction.recommendations.map((rec: string, index: number) => (
                      <li key={index}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
          
          <div className="bg-white border rounded-lg p-4">
            <h3 className="text-lg font-semibold mb-3">Session Details</h3>
            <div className="space-y-2 text-sm">
              <div><strong>Messages:</strong> {analytics.session.messageCount}</div>
              <div><strong>Active:</strong> {analytics.session.isActive ? 'Yes' : 'No'}</div>
              <div><strong>Start Time:</strong> {analytics.session.startTime}</div>
              <div><strong>Goals:</strong> {analytics.session.conversationGoals.join(', ') || 'None'}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Example 5: Testing and Demo
export const TestingExample: React.FC = () => {
  const [demoRunning, setDemoRunning] = React.useState(false);
  const [demoResults, setDemoResults] = React.useState<string>('');

  const runDemo = async () => {
    setDemoRunning(true);
    setDemoResults('Running comprehensive demo...\n\n');
    
    try {
      // Capture console output
      const originalLog = console.log;
      let output = '';
      
      console.log = (...args) => {
        output += args.join(' ') + '\n';
        originalLog(...args);
      };
      
      await runChatbotDemo();
      
      console.log = originalLog;
      setDemoResults(output);
    } catch (error) {
      setDemoResults(`Demo failed: ${error}`);
    } finally {
      setDemoRunning(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">System Testing & Demo</h2>
      
      <div className="mb-4">
        <button
          onClick={runDemo}
          disabled={demoRunning}
          className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
        >
          {demoRunning ? 'Running Demo...' : 'Run Comprehensive Demo'}
        </button>
      </div>
      
      {demoResults && (
        <div className="bg-black text-green-400 p-4 rounded-lg overflow-x-auto">
          <pre className="text-sm whitespace-pre-wrap">{demoResults}</pre>
        </div>
      )}
    </div>
  );
};

// Main integration guide component
export const ChatbotIntegrationGuide: React.FC = () => {
  const [activeExample, setActiveExample] = React.useState<string>('basic');

  const examples = {
    basic: { title: 'Basic Integration', component: BasicExample },
    programmatic: { title: 'Programmatic Usage', component: ProgrammaticExample },
    config: { title: 'Custom Configuration', component: CustomConfigExample },
    analytics: { title: 'Analytics & Monitoring', component: AnalyticsExample },
    testing: { title: 'Testing & Demo', component: TestingExample }
  };

  const ActiveComponent = examples[activeExample as keyof typeof examples].component;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-4xl font-bold text-center mb-8">
          Cancer Trials AI Chatbot Integration Guide
        </h1>
        
        {/* Navigation */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {Object.entries(examples).map(([key, example]) => (
            <button
              key={key}
              onClick={() => setActiveExample(key)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeExample === key
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {example.title}
            </button>
          ))}
        </div>
        
        {/* Active Example */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gray-100 px-6 py-4 border-b">
            <h2 className="text-xl font-semibold">
              {examples[activeExample as keyof typeof examples].title}
            </h2>
          </div>
          <div className="p-6">
            <ActiveComponent />
          </div>
        </div>
        
        {/* Quick Setup Instructions */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-800 mb-3">Quick Setup</h3>
          <div className="text-blue-700 space-y-2">
            <p><strong>1.</strong> Import the EnhancedChatBot component</p>
            <p><strong>2.</strong> Add it to your React component tree</p>
            <p><strong>3.</strong> Customize configuration as needed</p>
            <p><strong>4.</strong> Monitor analytics and user feedback</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatbotIntegrationGuide;
