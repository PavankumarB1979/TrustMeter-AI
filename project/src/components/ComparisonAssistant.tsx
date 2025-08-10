import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, MinusCircle } from 'lucide-react';
import { useProductContext } from '../context/ProductContext';
import { fetchAIComparison } from '../services/ai';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const ComparisonAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: 'Hello! I can help you compare products. What would you like to know?' 
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { selectedProducts } = useProductContext();
  
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    
    // Add user message
    const userMessage = { role: 'user' as const, content: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);
    
    try {
      // If there are selected products for comparison, include them in the context
      let context = '';
      if (selectedProducts.length > 0) {
        context = `Comparing: ${selectedProducts.map(p => p.title).join(' vs ')}. `;
      }
      
      // Get AI response
      const response = await fetchAIComparison(context + inputValue);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (error) {
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, I had trouble processing that request. Please try again.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };
  
  const toggleChat = () => {
    setIsOpen(prev => !prev);
  };

  return (
    <>
      {/* Chat button */}
      <button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 bg-blue-600 text-white rounded-full p-3 shadow-lg hover:bg-blue-700 transition-all duration-200 z-50"
        aria-label="Open comparison assistant"
      >
        <MessageSquare className="h-6 w-6" />
      </button>
      
      {/* Chat panel */}
      <div 
        className={`fixed bottom-20 right-6 w-80 sm:w-96 bg-white rounded-lg shadow-xl z-50 transition-all duration-300 transform ${
          isOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between bg-blue-600 text-white p-4 rounded-t-lg">
          <div className="flex items-center">
            <MessageSquare className="h-5 w-5 mr-2" />
            <h3 className="font-medium">Product Comparison</h3>
          </div>
          <button onClick={toggleChat} className="text-white hover:text-blue-100">
            <MinusCircle className="h-5 w-5" />
          </button>
        </div>
        
        {/* Selected products for comparison */}
        {selectedProducts.length > 0 && (
          <div className="p-3 bg-blue-50 border-b border-blue-100 flex items-center overflow-x-auto">
            <span className="text-xs text-blue-700 mr-2 whitespace-nowrap">Comparing:</span>
            <div className="flex gap-2 overflow-x-auto">
              {selectedProducts.map(product => (
                <div 
                  key={product.id}
                  className="flex items-center bg-white px-2 py-1 rounded-full border border-blue-200 text-xs whitespace-nowrap"
                >
                  {product.title.substring(0, 15)}
                  {product.title.length > 15 ? '...' : ''}
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Messages */}
        <div className="h-80 overflow-y-auto p-4">
          {messages.map((message, index) => (
            <div 
              key={index} 
              className={`mb-3 ${message.role === 'user' ? 'text-right' : ''}`}
            >
              <div 
                className={`inline-block rounded-lg px-4 py-2 max-w-[80%] ${
                  message.role === 'user' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-gray-100 text-gray-800'
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center mb-3">
              <div className="bg-gray-100 text-gray-800 rounded-lg px-4 py-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        {/* Input */}
        <form onSubmit={handleSubmit} className="p-3 border-t border-gray-200">
          <div className="flex items-center">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about product comparison..."
              className="flex-1 py-2 px-3 bg-gray-100 rounded-l-lg focus:outline-none focus:ring-1 focus:ring-blue-500"
              disabled={isLoading}
            />
            <button 
              type="submit" 
              className="bg-blue-600 text-white py-2 px-3 rounded-r-lg hover:bg-blue-700 transition-colors"
              disabled={isLoading}
            >
              <Send className="h-5 w-5" />
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default ComparisonAssistant;