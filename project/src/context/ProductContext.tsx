import React, { createContext, useState, useContext, useCallback, ReactNode } from 'react';
import { Product } from '../types';
import { sampleProducts } from '../data/sampleProducts';

interface ProductContextType {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  searchResults: Product[];
  setSearchResults: (results: Product[]) => void;
  topTrustedProducts: Product[];
  trendingProducts: Product[];
  recentlyViewedProducts: Product[];
  selectedProducts: Product[];
  isLoading: boolean;
  searchProducts: (query: string) => Promise<void>;
  getProductById: (id: string) => Product | undefined;
  addToRecentlyViewed: (product: Product) => void;
  fetchTopTrustedProducts: () => void;
  fetchTrendingProducts: () => void;
  addProductToComparison: (product: Product) => void;
  removeProductFromComparison: (productId: string) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider: React.FC<ProductProviderProps> = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [topTrustedProducts, setTopTrustedProducts] = useState<Product[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [recentlyViewedProducts, setRecentlyViewedProducts] = useState<Product[]>([]);
  const [selectedProducts, setSelectedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [allProducts, setAllProducts] = useState<Product[]>([...sampleProducts]);

  const cacheProducts = useCallback((products: Product[]) => {
    setAllProducts(prev => {
      const merged = [...prev];
      products.forEach(p => {
        if (!merged.find(existing => existing.id === p.id)) {
          merged.push(p);
        }
      });
      return merged;
    });
  }, []);

  const searchProducts = useCallback(async (query: string) => {
    setIsLoading(true);
    try {
      const products = sampleProducts
        .filter(product => typeof product.title === 'string')
        .filter(product => product.title.toLowerCase().includes(query.toLowerCase()));

      setSearchResults(products);
      cacheProducts(products); // 🔄 Cache in allProducts
    } catch (error) {
      console.error('Error searching products:', error);
      setSearchResults([]);
    } finally {
      setIsLoading(false);
    }
  }, [cacheProducts]);

  const getProductById = useCallback((id: string) => {
    return allProducts.find(product => product.id === id);
  }, [allProducts]);

  const addToRecentlyViewed = useCallback((product: Product) => {
    setRecentlyViewedProducts(prev => {
      const filtered = prev.filter(p => p.id !== product.id);
      return [product, ...filtered].slice(0, 4);
    });
  }, []);

  const fetchTopTrustedProducts = useCallback(() => {
    const topTrusted = sampleProducts
      .filter(product => product.trustScore > 80)
      .sort((a, b) => b.trustScore - a.trustScore)
      .slice(0, 4);
    setTopTrustedProducts(topTrusted);
    cacheProducts(topTrusted);
  }, [cacheProducts]);

  const fetchTrendingProducts = useCallback(() => {
    const shuffled = [...sampleProducts].sort(() => 0.5 - Math.random());
    const trending = shuffled.slice(0, 4);
    setTrendingProducts(trending);
    cacheProducts(trending);
  }, [cacheProducts]);

  const addProductToComparison = useCallback((product: Product) => {
    setSelectedProducts(prev => {
      if (prev.some(p => p.id === product.id)) return prev;
      if (prev.length >= 3) return [...prev.slice(1), product];
      return [...prev, product];
    });
  }, []);

  const removeProductFromComparison = useCallback((productId: string) => {
    setSelectedProducts(prev => prev.filter(p => p.id !== productId));
  }, []);

  return (
    <ProductContext.Provider
      value={{
        searchTerm,
        setSearchTerm,
        searchResults,
        setSearchResults,
        topTrustedProducts,
        trendingProducts,
        recentlyViewedProducts,
        selectedProducts,
        isLoading,
        searchProducts,
        getProductById,
        addToRecentlyViewed,
        fetchTopTrustedProducts,
        fetchTrendingProducts,
        addProductToComparison,
        removeProductFromComparison,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProductContext = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProductContext must be used within a ProductProvider');
  }
  return context;
};
