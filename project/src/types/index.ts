export interface Product {
  id: string;
  title: string;
  description?: string;
  price: number;
  imageUrl: string;
  url: string;
  rating: number;
  reviewCount: number;
  trustScore: number;
  biasScore: number;
  retailers: string[];
  category: string;
}

export interface Review {
  id: string;
  rating: number;
  text: string;
  source: string;
  date: string;
  helpfulCount: number;
  biasFlag: boolean;
  verified: boolean;
}

export interface TrendData {
  date: string;
  score: number;
}

export interface SentimentBreakdown {
  positive: number;
  negative: number;
  neutral: number;
  keywords: {
    positive: string[];
    negative: string[];
  };
}

export interface RetailerInfo {
  name: string;
  logo: string;
  color: string;
}