// This is the complete, corrected version of your ProductDetail component
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, MessageSquare, Award, ThumbsUp, AlertTriangle, ThumbsDown } from 'lucide-react';
import TrustScoreBadge from '../components/TrustScoreBadge';
import RetailerIcon from '../components/RetailerIcon';
import TrustScoreGauge from '../components/TrustScoreGauge';
import TrustScoreChart from '../components/TrustScoreChart';
// import ReviewList from './ReviewList';
import { Product, Review, SentimentBreakdown } from '../types';

interface ProductDetailProps {
  product: Product;
  addProductToComparison: (product: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, addProductToComparison }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'reviews' | 'analysis'>('overview');
  if (!product) {
    return <div className="p-4 text-gray-500">Loading product details...</div>;
  }

  const trendData = [
    { date: 'Jan', score: product.trustScore - 8 },
    { date: 'Feb', score: product.trustScore - 5 },
    { date: 'Mar', score: product.trustScore - 10 },
    { date: 'Apr', score: product.trustScore - 3 },
    { date: 'May', score: product.trustScore - 1 },
    { date: 'Jun', score: product.trustScore + 2 },
    { date: 'Jul', score: product.trustScore },
  ];

  const sentimentBreakdown: SentimentBreakdown = {
    positive: 68,
    negative: 18,
    neutral: 14,
    keywords: {
      positive: ['quality', 'durable', 'fast', 'reliable', 'excellent'],
      negative: ['expensive', 'complicated', 'slow charging'],
    },
  };

  const recentReviews: Review[] = [
    {
      id: '1',
      rating: 5,
      text: 'Absolutely love this product! The quality is outstanding and it works perfectly as described.',
      source: 'amazon',
      date: 'July 15, 2023',
      helpfulCount: 24,
      biasFlag: false,
      verified: true,
    },
    {
      id: '2',
      rating: 4,
      text: 'Great product overall. Delivery was a bit late, but customer service was helpful.',
      source: 'amazon',
      date: 'August 2, 2023',
      helpfulCount: 18,
      biasFlag: false,
      verified: false,
    },
    {
      id: '3',
      rating: 3,
      text: 'The product is okay. It does the job but I expected better build quality for the price.',
      source: 'google',
      date: 'September 10, 2023',
      helpfulCount: 5,
      biasFlag: false,
      verified: true,
    },
  ];

  const flaggedReviews: Review[] = [
    {
      id: '4',
      rating: 2,
      text: 'Not very satisfied. It stopped working after a month of use.',
      source: 'google',
      date: 'October 5, 2023',
      helpfulCount: 12,
      biasFlag: false,
      verified: false,
    },
    {
      id: '5',
      rating: 1,
      text: 'Terrible experience. Would not recommend to anyone.',
      source: 'amazon',
      date: 'November 1, 2023',
      helpfulCount: 30,
      biasFlag: false,
      verified: true,
    },
  ];

  const handleCompareClick = () => {
    addProductToComparison(product);
  };

  return (
    <div>
      <div className="mb-6">
        <Link to="/search" className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800">
          <ArrowLeft className="h-4 w-4 mr-1" />
          Back to search
        </Link>
      </div>

      <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3">
            <div className="bg-gray-50 rounded-lg p-4 flex items-center justify-center">
              <img src={product.imageUrl} alt={product.title} className="max-h-64 object-contain" />
            </div>
          </div>

          <div className="md:w-2/3">
            <div className="flex items-center mb-2">
              <TrustScoreBadge score={product.trustScore} showLabel={true} size="lg" />
              <div className="ml-auto flex items-center">
                {product.retailers.map((retailer) => (
                  <RetailerIcon key={retailer} retailer={retailer} size={24} />
                ))}
              </div>
            </div>

            <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.title}</h1>

            <div className="flex items-center mb-4">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className={`text-lg ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="ml-2 text-gray-600">({product.reviewCount} reviews)</span>
            </div>

            <p className="text-2xl font-semibold text-gray-900 mb-4">${product.price.toFixed(2)}</p>

            <p className="text-gray-700 mb-6">{product.description || 'No description available.'}</p>

            <div className="flex flex-wrap gap-3">
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <ShoppingCart className="mr-2 h-4 w-4" />
                View on {product.retailers[0]}
              </a>
              <button
                onClick={handleCompareClick}
                className="inline-flex items-center px-4 py-2 bg-white text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <MessageSquare className="mr-2 h-4 w-4" />
                Add to Comparison
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6 border-b border-gray-200">
        <div className="flex space-x-8">
          {['overview', 'reviews', 'analysis'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`py-4 text-sm font-medium border-b-2 ${
                activeTab === tab
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab === 'overview' && 'Trust Overview'}
              {tab === 'reviews' && 'Reviews'}
              {tab === 'analysis' && 'Sentiment Analysis'}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'overview' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6 flex flex-col items-center justify-center">
              <TrustScoreGauge score={product.trustScore} />
              <p className="text-sm text-gray-500 mt-4 text-center">
                Based on {product.reviewCount} reviews across {product.retailers.length} platforms
              </p>
            </div>
            <div className="md:col-span-2">
              <TrustScoreChart trendData={trendData} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Trust Highlights</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Award className="h-5 w-5 text-green-500" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">Strong Positive Sentiment</p>
                    <p className="text-sm text-gray-500">68% of reviews express positive sentiment.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <ThumbsUp className="h-5 w-5 text-blue-500" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">Consistent Ratings</p>
                    <p className="text-sm text-gray-500">84% of ratings are 4-5 stars across all platforms.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Trust Concerns</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">Potential Bias Detected</p>
                    <p className="text-sm text-gray-500">5 reviews flagged for unusually enthusiastic language.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <ThumbsDown className="h-5 w-5 text-red-500" />
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">Quality Concerns</p>
                    <p className="text-sm text-gray-500">18% of negative reviews mention durability issues.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === 'reviews' && (
  <div className="space-y-8">
    {/* Recent Reviews */}
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-medium text-gray-800 mb-4">Recent Reviews</h3>
      <ul className="space-y-4">
        {recentReviews.map((review, index) => (
          <li key={index} className="border-b border-gray-100 pb-4">
            <p className="text-sm text-gray-700 mb-1">"{review.text}"</p>
            <p className="text-xs text-gray-500">
              Rating: {review.rating} ★ — {review.source}
            </p>
          </li>
        ))}
      </ul>
    </div>

    {/* Flagged Reviews */}
    <div className="bg-white rounded-lg shadow-sm p-6">
      <h3 className="text-lg font-medium text-gray-800 mb-4">Flagged Reviews</h3>
      <ul className="space-y-4">
        {flaggedReviews.map((review, index) => (
          <li key={index} className="border-b border-gray-100 pb-4">
            <p className="text-sm text-gray-700 mb-1">"{review.text}"</p>
            <p className="text-xs text-gray-500">
              Rating: {review.rating} ★ — {review.source}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </div>
)}


      {activeTab === 'analysis' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Sentiment Breakdown</h3>
              {(['positive', 'neutral', 'negative'] as const).map((type) => (
                <div key={type} className="mb-6">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700 capitalize">{type}</span>
                    <span className="text-sm font-medium text-gray-700">{sentimentBreakdown[type]}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        type === 'positive'
                          ? 'bg-green-500'
                          : type === 'neutral'
                          ? 'bg-gray-500'
                          : 'bg-red-500'
                      }`}
                      style={{ width: `${sentimentBreakdown[type]}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium text-gray-800 mb-4">Common Keywords</h3>
              {(['positive', 'negative'] as const).map((type) => (
                <div key={type} className="mb-6">
                  <h4 className="text-sm font-medium text-gray-700 mb-2 capitalize">{type}</h4>
                  <div className="flex flex-wrap gap-2">
                    {sentimentBreakdown.keywords[type].map((keyword, index) => (
                      <span
                        key={index}
                        className={`inline-block px-3 py-1 text-sm rounded-full ${
                          type === 'positive'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-medium text-gray-800 mb-4">Platform Comparison</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {product.retailers.map((retailer) => (
                <div key={retailer} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center mb-3">
                    <RetailerIcon retailer={retailer} size={24} />
                    <span className="ml-2 font-medium text-gray-800 capitalize">{retailer}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Trust Score</span>
                      <TrustScoreBadge score={Math.floor(Math.random() * 15) + 75} size="sm" />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Reviews</span>
                      <span className="text-sm font-medium">{Math.floor(Math.random() * 500) + 100}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">Avg. Rating</span>
                      <span className="text-sm font-medium">{(Math.random() * 1.5 + 3.5).toFixed(1)}/5</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ProductDetail;
