import CategoryFilter, { CategoryType } from '../CategoryFilter';
import { useState } from 'react';

export default function CategoryFilterExample() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  
  const mockCounts = {
    all: 45,
    flight: 8,
    hotel: 9,
    car: 6,
    activity: 10,
  };

  const handleCategoryChange = (category: CategoryType) => {
    setActiveCategory(category);
    console.log('Active category changed to:', category);
  };

  return (
    <div className="max-w-4xl">
      <CategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={handleCategoryChange}
        counts={mockCounts}
      />
    </div>
  );
}