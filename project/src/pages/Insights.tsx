import React from 'react';
import { TrendingUp, ShieldCheck, Users, BarChart2 } from 'lucide-react';
import TrustScoreChart from '../components/TrustScoreChart';

const Insights: React.FC = () => {
  const trendData = [
    { date: 'Jan', score: 72 },
    { date: 'Feb', score: 75 },
    { date: 'Mar', score: 78 },
    { date: 'Apr', score: 82 },
    { date: 'May', score: 85 },
    { date: 'Jun', score: 88 },
    { date: 'Jul', score: 91 },
  ];

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold text-gray-900">Market Insights</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <TrendingUp className="h-6 w-6 text-blue-600" />
            </div>
            <span className="text-sm text-gray-500">vs last month</span>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">+15.3%</h3>
          <p className="text-gray-600">Average Trust Score Growth</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-green-100 p-3 rounded-full">
              <ShieldCheck className="h-6 w-6 text-green-600" />
            </div>
            <span className="text-sm text-gray-500">this week</span>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">92.7%</h3>
          <p className="text-gray-600">Verified Purchase Rate</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-purple-100 p-3 rounded-full">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <span className="text-sm text-gray-500">daily average</span>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">12.8K</h3>
          <p className="text-gray-600">Active Users</p>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-amber-100 p-3 rounded-full">
              <BarChart2 className="h-6 w-6 text-amber-600" />
            </div>
            <span className="text-sm text-gray-500">this month</span>
          </div>
          <h3 className="text-2xl font-semibold text-gray-900">487K</h3>
          <p className="text-gray-600">Products Analyzed</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Trust Score Trends</h3>
          <TrustScoreChart trendData={trendData} height={300} />
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Category Performance</h3>
          <div className="space-y-4">
            {[
              { category: 'Smartphones', score: 88, growth: 12 },
              { category: 'Laptops', score: 85, growth: 8 },
              { category: 'Audio Devices', score: 82, growth: 15 },
              { category: 'Smart Home', score: 79, growth: 18 },
              { category: 'Wearables', score: 84, growth: 10 }
            ].map(item => (
              <div key={item.category} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{item.category}</span>
                    <span className="text-sm text-gray-500">{item.score}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>
                <span className="ml-4 text-sm text-green-600">+{item.growth}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Top Retailers by Trust</h3>
          <div className="space-y-4">
            {[
              { name: 'Amazon', score: 94 },
              { name: 'Flipkart', score: 92 },
              { name: 'Croma', score: 88 },
              { name: 'Reliance Digital', score: 86 }
            ].map(retailer => (
              <div key={retailer.name} className="flex items-center">
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">{retailer.name}</span>
                    <span className="text-sm text-gray-500">{retailer.score}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full" 
                      style={{ width: `${retailer.score}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Price Range Distribution</h3>
          <div className="space-y-4">
            {[
              { range: '₹0 - ₹10,000', percentage: 35 },
              { range: '₹10,000 - ₹25,000', percentage: 28 },
              { range: '₹25,000 - ₹50,000', percentage: 20 },
              { range: '₹50,000+', percentage: 17 }
            ].map(range => (
              <div key={range.range}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{range.range}</span>
                  <span className="text-sm text-gray-500">{range.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-purple-600 h-2 rounded-full" 
                    style={{ width: `${range.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Trust Score Components</h3>
          <div className="space-y-6">
            {[
              { name: 'Verified Reviews', weight: 30 },
              { name: 'Product Quality', weight: 25 },
              { name: 'Seller Reputation', weight: 20 },
              { name: 'Customer Service', weight: 15 },
              { name: 'Price Fairness', weight: 10 }
            ].map(component => (
              <div key={component.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{component.name}</span>
                  <span className="text-sm text-gray-500">{component.weight}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-amber-600 h-2 rounded-full" 
                    style={{ width: `${component.weight * 2}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;