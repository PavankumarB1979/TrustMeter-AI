import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Filter, SlidersHorizontal } from 'lucide-react';
import ProductGrid from '../components/ProductGrid';
import { useProductContext } from '../context/ProductContext';

const SearchResults: React.FC = () => {
  const location = useLocation();
  const [showFilters, setShowFilters] = useState(false);
  const [selectedRetailers, setSelectedRetailers] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [minTrustScore, setMinTrustScore] = useState<number>(0);
  
  const { 
    searchResults, 
    isLoading,
    searchTerm,
    searchProducts 
  } = useProductContext();

  // Parse query parameters
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const query = queryParams.get('q') || searchTerm;
    
    if (query) {
      searchProducts(query);
    }
  }, [location.search, searchTerm, searchProducts]);

  const toggleFilters = () => {
    setShowFilters(!showFilters);
  };

  const handleRetailerFilter = (retailer: string) => {
    if (selectedRetailers.includes(retailer)) {
      setSelectedRetailers(selectedRetailers.filter(r => r !== retailer));
    } else {
      setSelectedRetailers([...selectedRetailers, retailer]);
    }
  };

  // Apply filters to the search results
  const filteredProducts = Array.isArray(searchResults)
  ? searchResults.filter(product => {
      const matchesRetailer =
        selectedRetailers.length === 0 ||
        product.retailers.some((r: string) => selectedRetailers.includes(r));

      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];

      const matchesTrustScore = product.trustScore >= minTrustScore;

      return matchesRetailer && matchesPrice && matchesTrustScore;
    })
  : [];


  const retailers = ['amazon', 'ebay', 'walmart', 'bestbuy', 'target'];

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          {searchTerm ? `Search results for "${searchTerm}"` : 'All Products'}
        </h1>
        <p className="text-gray-600 mt-1">
          {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
        </p>
      </div>
      
      <div className="flex flex-col md:flex-row gap-6">
        {/* Filters - Mobile Toggle */}
        <div className="md:hidden">
          <button
            onClick={toggleFilters}
            className="w-full flex items-center justify-center py-2 px-4 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
          >
            <Filter className="h-4 w-4 mr-2" />
            {showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>
        
        {/* Filters - Sidebar */}
        <div className={`${showFilters ? 'block' : 'hidden'} md:block md:w-64 flex-shrink-0`}>
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-medium text-gray-900">Filters</h3>
              <SlidersHorizontal className="h-4 w-4 text-gray-500" />
            </div>
            
            {/* Retailers */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Retailers</h4>
              {retailers.map(retailer => (
                <div key={retailer} className="flex items-center mb-2">
                  <input
                    type="checkbox"
                    id={`retailer-${retailer}`}
                    checked={selectedRetailers.includes(retailer)}
                    onChange={() => handleRetailerFilter(retailer)}
                    className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                  <label htmlFor={`retailer-${retailer}`} className="ml-2 text-sm text-gray-600 capitalize">
                    {retailer}
                  </label>
                </div>
              ))}
            </div>
            
            {/* Price Range */}
            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Price Range</h4>
              <div className="flex items-center gap-2">
                <div className="w-full">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    value={priceRange[1]}
                    onChange={e => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>${priceRange[0]}</span>
                    <span>${priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Trust Score */}
            <div>
              <h4 className="text-sm font-medium text-gray-700 mb-2">Minimum Trust Score</h4>
              <input
                type="range"
                min="0"
                max="100"
                value={minTrustScore}
                onChange={e => setMinTrustScore(parseInt(e.target.value))}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>0</span>
                <span>{minTrustScore}</span>
                <span>100</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Product Grid */}
        <div className="flex-1">
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <ProductGrid products={filteredProducts} />
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;