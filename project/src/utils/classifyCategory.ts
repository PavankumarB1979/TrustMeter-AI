// src/utils/classifyCategory.ts
export const classifyCategory = (title: string, description?: string): string => {
  const text = `${title} ${description || ''}`.toLowerCase();

  if (text.includes('laptop') || text.includes('notebook')) return 'Electronics';
  if (text.includes('shoes') || text.includes('sneakers')) return 'Footwear';
  if (text.includes('shirt') || text.includes('jeans')) return 'Clothing';
  if (text.includes('book') || text.includes('novel')) return 'Books';
  if (text.includes('fridge') || text.includes('microwave')) return 'Appliances';
  
  return 'Other';
};
