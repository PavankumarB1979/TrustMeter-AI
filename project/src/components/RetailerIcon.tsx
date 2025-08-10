import React from 'react';
import { ShoppingBag } from 'lucide-react';

type RetailerType = 'amazon' | 'flipkart' | 'ebay' | 'snapdeal' | 'ajio' | 'nike' | 'adidas' | 'puma' | 'reebok' | string;

interface RetailerIconProps {
  retailer: RetailerType;
  size?: number;
}

const RetailerIcon: React.FC<RetailerIconProps> = ({ retailer, size = 24 }) => {
  const getRetailerColor = (retailer: RetailerType): string => {
    switch (retailer.toLowerCase()) {
      case 'amazon': return 'bg-[#FF9900]';
      case 'flipkart': return 'bg-[#2874F0]';
      case 'ebay': return 'bg-[#E53238]';
      case 'snapdeal': return 'bg-[#E40046]';
      case 'ajio': return 'bg-[#2C4152]';
      case 'nike': return 'bg-black';
      case 'adidas': return 'bg-black';
      case 'puma': return 'bg-[#D13138]';
      case 'reebok': return 'bg-[#E41D1D]';
      case 'croma': return 'bg-[#1D4ED8]';
      case 'apple': return 'bg-[#555555]';
      case 'samsung': return 'bg-[#1428A0]';
      case 'oneplus': return 'bg-[#EB0028]';
      default: return 'bg-gray-400';
    }
  };

  const getRetailerInitial = (retailer: RetailerType): string => {
    return retailer.charAt(0).toUpperCase();
  };

  return (
    <div 
      className={`${getRetailerColor(retailer)} rounded-full flex items-center justify-center text-white`}
      style={{ width: `${size}px`, height: `${size}px` }}
      title={retailer.charAt(0).toUpperCase() + retailer.slice(1)}
    >
      {size > 16 ? (
        getRetailerInitial(retailer)
      ) : (
        <ShoppingBag className="w-3 h-3" />
      )}
    </div>
  );
};

export default RetailerIcon;