import { Product } from '../types';
import { classifyCategory } from '../utils/classifyCategory.ts';

const BASE_URL = '/api/products';

const transformProductData = (rawData: any[]): Product[] => {
  return rawData.map((item: any, index: number) => {
    const title = item.title || 'Untitled';
    const description = item.condition || item.extensions?.join(', ') || '';

    const category = classifyCategory(title, description);
    const price = item.price?.extracted || 0;
    const imageUrl = item.thumbnail || '';
    const url = item.link || '';
    const rating = Math.floor(Math.random() * 2) + 3.5; // 3.5 - 5.0
    const reviewCount = Math.floor(Math.random() * 500) + 50;
    const trustScore = Math.floor(Math.random() * 20) + 80;
    const biasScore = Math.floor(Math.random() * 40) + 20;
    const retailers = [url.includes('ebay') ? 'eBay' : 'Unknown'];

    return {
      id: `${index}-${Date.now()}`,
      title,
      description,
      price,
      imageUrl,
      url,
      rating,
      reviewCount,
      trustScore,
      biasScore,
      retailers,
      category,
    };
  });
};

export const fetchProducts = async (query: string): Promise<Product[]> => {
  try {
    const response = await fetch(`${BASE_URL}?q=${encodeURIComponent(query)}`);
    const rawData = await response.json();
    return transformProductData(rawData);
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
};

export const fetchProductById = async (id: string): Promise<Product | undefined> => {
  try {
    const response = await fetch(`${BASE_URL}/${encodeURIComponent(id)}`);
    const rawData = await response.json();
    const products = transformProductData([rawData]);
    return products[0];
  } catch (error) {
    console.error('Error fetching product:', error);
    return undefined;
  }
};

export const fetchProductsByCategory = async (category: string): Promise<Product[]> => {
  try {
    const response = await fetch(`${BASE_URL}/category/${encodeURIComponent(category)}`);
    const rawData = await response.json();
    return transformProductData(rawData);
  } catch (error) {
    console.error('Error fetching products by category:', error);
    return [];
  }
};

export const fetchTrendingProducts = async (): Promise<Product[]> => {
  try {
    const response = await fetch(`${BASE_URL}/trending`);
    const rawData = await response.json();
    return transformProductData(rawData);
  } catch (error) {
    console.error('Error fetching trending products:', error);
    return [];
  }
};
