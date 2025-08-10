import React, { useEffect } from 'react';
import { ArrowRight, TrendingUp, Shield, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductGrid from '../components/ProductGrid';
import TrustScoreChart from '../components/TrustScoreChart';
import { useProductContext } from '../context/ProductContext';

const HomePage: React.FC = () => {
  const { 
    topTrustedProducts, 
    trendingProducts,
    recentlyViewedProducts,
    fetchTopTrustedProducts,
    fetchTrendingProducts
  } = useProductContext();

  useEffect(() => {
    fetchTopTrustedProducts();
    fetchTrendingProducts();
  }, [fetchTopTrustedProducts, fetchTrendingProducts]);

  // Sample trend data
  const trendData = [
    { date: 'Jan', score: 72 },
    { date: 'Feb', score: 75 },
    { date: 'Mar', score: 69 },
    { date: 'Apr', score: 78 },
    { date: 'May', score: 82 },
    { date: 'Jun', score: 85 },
    { date: 'Jul', score: 91 },
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 mb-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Make <span className="text-blue-600">trusted</span> purchase decisions
          </h1>
          <p className="text-lg text-gray-700 mb-6">
            TrustMeter AI analyzes thousands of reviews across multiple platforms to give you accurate trust scores for every product.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/search"
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Explore Products <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Score Trends Section */}
      <section className="mb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <TrustScoreChart trendData={trendData} />
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-medium text-gray-800 mb-4">Trust Insights</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <TrendingUp className="h-5 w-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-600">Electronics category showing 15% increase in trust scores over last quarter</p>
              </li>
              <li className="flex items-start">
                <Shield className="h-5 w-5 text-blue-500 mr-2 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-600">64% of shoppers check trust scores before making purchases over $100</p>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="h-5 w-5 text-purple-500 mr-2 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-gray-600">Products with trust scores above 85 have 3.2x lower return rates</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Top Trusted Products */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Top Trusted Products</h2>
          <Link to="/search?filter=top-trusted" className="text-blue-600 hover:text-blue-800 flex items-center">
            View all <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        <ProductGrid products={topTrustedProducts} />
      </section>

      {/* Trending Products */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">Trending Products</h2>
          <Link to="/search?filter=trending" className="text-blue-600 hover:text-blue-800 flex items-center">
            View all <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
        <ProductGrid products={trendingProducts} />
      </section>

      {/* Recently Viewed */}
      {recentlyViewedProducts.length > 0 && (
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-800">Recently Viewed</h2>
          </div>
          <ProductGrid products={recentlyViewedProducts} />
        </section>
      )}
    </div>
  );
};

export default HomePage;