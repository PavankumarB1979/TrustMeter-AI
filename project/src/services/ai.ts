import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Validate environment variables
if (!supabaseUrl) {
  throw new Error('VITE_SUPABASE_URL is not defined in environment variables');
}

if (!supabaseAnonKey) {
  throw new Error('VITE_SUPABASE_ANON_KEY is not defined in environment variables');
}

// Validate URL format
try {
  new URL(supabaseUrl);
} catch (error) {
  throw new Error(`Invalid VITE_SUPABASE_URL format: ${supabaseUrl}`);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || '';
const SITE_URL = 'https://trustmeter.ai';
const SITE_NAME = 'TrustMeter AI';

export const fetchAIComparison = async (prompt: string): Promise<string> => {
  try {
    // Get product context from the prompt
    const productContext = await extractProductContext(prompt);
    
    // Generate response using OpenRouter
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "HTTP-Referer": SITE_URL,
        "X-Title": SITE_NAME,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "meta-llama/llama-4-maverick:free",
        "messages": [
          {
            "role": "system",
            "content": `You are a helpful AI assistant for TrustMeter AI, an e-commerce trust and reputation analysis platform. 
            Use the following product context in your responses: ${productContext}`
          },
          {
            "role": "user",
            "content": prompt
          }
        ]
      })
    });

    const data = await response.json();
    return data.choices[0].message.content;
  } catch (error) {
    console.error('Error in AI comparison:', error);
    return "I apologize, but I'm having trouble processing your request. Please try again.";
  }
};

const extractProductContext = async (prompt: string): Promise<string> => {
  const keywords = prompt.toLowerCase().split(' ');
  
  // Extract product names and features
  const productTerms = keywords.filter(word => 
    word.length > 3 && 
    !['what', 'which', 'how', 'when', 'where', 'compare'].includes(word)
  );
  
  if (productTerms.length === 0) return '';
  
  // Query products based on extracted terms
  const { data: products } = await supabase
    .from('products')
    .select('*')
    .textSearch('title', productTerms.join(' | '));
    
  return products ? JSON.stringify(products) : '';
};