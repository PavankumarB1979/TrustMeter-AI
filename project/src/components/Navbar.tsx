import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, BarChart3, Shield } from 'lucide-react';
import { useProductContext } from '../context/ProductContext';
import { Product } from '../types';
import { fetchProducts } from '../services/api';

const Navbar: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { setSearchTerm, setSearchResults } = useProductContext();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchQuery.trim().length > 2) {
        try {
          const products = await fetchProducts(searchQuery);
          console.log("Fetched suggestions:", products);

          const productArray = Array.isArray(products) ? products : [];
          setSuggestions(productArray.slice(0, 5));
          setShowSuggestions(true);
        } catch (error) {
          console.error("Failed to fetch suggestions:", error);
          setSuggestions([]);
          setShowSuggestions(false);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };

    const debounceTimer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounceTimer);
  }, [searchQuery]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      try {
        const results = await fetchProducts(searchQuery);
        const productArray = Array.isArray(results) ? results : [];
        setSearchResults(productArray);
        setSearchTerm(searchQuery);
        setShowSuggestions(false);
        navigate('/search');
      } catch (error) {
        console.error("Failed to fetch search results:", error);
      }
    }
  };

  const handleSuggestionClick = async (product: Product) => {
    try {
      setSearchQuery(product.title); // Show clicked suggestion in input
      const results = await fetchProducts(product.title);
      setSearchResults(results);
      setSearchTerm(product.title);
      setShowSuggestions(false);
      navigate('/search');
    } catch (error) {
      console.error('Failed to fetch search results from suggestion:', error);
    }
  };

  const handleInsightsClick = () => {
    navigate('/insights');
  };

  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-blue-500" />
            <span className="font-bold text-xl text-gray-800">TrustMeter AI</span>
          </Link>

          <div className="flex-1 max-w-2xl mx-8 relative" ref={suggestionsRef}>
            <form onSubmit={handleSearch}>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products..."
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 text-sm transition-all duration-200"
                />
              </div>
            </form>

            {showSuggestions && suggestions.length > 0 && (
              <div className="absolute z-50 w-full mt-1 bg-white rounded-lg shadow-lg border border-gray-200">
                {suggestions.map((product) => (
                  <div
                    key={product.id}
                    className="block px-4 py-2 hover:bg-gray-50 transition-colors cursor-pointer"
                    onClick={() => handleSuggestionClick(product)}
                  >
                    <div className="flex items-center">
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        className="w-10 h-10 object-contain mr-3"
                      />
                      <div>
                        <div className="text-sm text-gray-900 line-clamp-1">{product.title}</div>
                        <div className="text-xs text-gray-500">₹{product.price.toLocaleString('en-IN')}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={handleInsightsClick}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-600 bg-blue-50 hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200"
            >
              <BarChart3 className="mr-2 h-4 w-4" />
              Insights
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
