import React from 'react';
import { Star, StarHalf, Star as StarOutline, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import RetailerIcon from './RetailerIcon';
import TrustScoreBadge from './TrustScoreBadge';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    const totalStars = 5;

    return (
      <div className="flex items-center">
        {Array.from({ length: totalStars }).map((_, i) => {
          if (i < fullStars) {
            return <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />;
          } else if (i === fullStars && halfStar) {
            return <StarHalf key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />;
          } else {
            return <StarOutline key={i} className="h-4 w-4 text-gray-300" />;
          }
        })}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="relative">
        <img 
          src={product.imageUrl || '/fallback-image.png'}
          alt={product.title}
          className="w-full h-48 object-contain bg-gray-50 p-4"
        />
        <TrustScoreBadge score={product.trustScore} className="absolute top-2 right-2" />
      </div>

      <div className="p-4 flex flex-col space-y-2">
        <Link to={`/product/${product.id}`} className="hover:text-blue-600 transition-colors">
          <h3 className="text-base font-semibold text-gray-900 line-clamp-2">{product.title}</h3>
        </Link>

        <div className="flex items-center text-sm text-gray-600">
          {renderStars(product.rating)}
          <span className="ml-1">({product.reviewCount})</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-lg font-semibold text-gray-900">${product.price.toFixed(2)}</span>
          <div className="flex space-x-1">
            {product.retailers.map((retailer) => (
              <RetailerIcon key={retailer} retailer={retailer} size={20} />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <Link 
            to={`/product/${product.id}`}
            className="text-sm font-medium text-blue-600 hover:text-blue-500"
          >
            View Details
          </Link>
          <a 
            href={product.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-medium text-gray-600 hover:text-gray-900"
          >
            Shop <ExternalLink className="ml-1 h-3 w-3" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
