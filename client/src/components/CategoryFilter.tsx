import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plane, Hotel, Car, MapPin, Star } from "lucide-react";
import { useState } from "react";

export type CategoryType = 'all' | 'flight' | 'hotel' | 'car' | 'activity';

interface CategoryFilterProps {
  activeCategory: CategoryType;
  onCategoryChange: (category: CategoryType) => void;
  counts?: Partial<Record<CategoryType, number>>;
}

const categories = [
  { key: 'all' as const, label: 'All Options', icon: Star },
  { key: 'flight' as const, label: 'Flights', icon: Plane },
  { key: 'hotel' as const, label: 'Hotels', icon: Hotel },
  { key: 'car' as const, label: 'Car Rentals', icon: Car },
  { key: 'activity' as const, label: 'Activities', icon: MapPin },
];

export default function CategoryFilter({ 
  activeCategory, 
  onCategoryChange, 
  counts = {} 
}: CategoryFilterProps) {
  return (
    <div className="bg-card border-card-border border rounded-lg p-4 mb-6" data-testid="filter-categories">
      <h2 className="text-lg font-semibold mb-3 text-card-foreground">
        Browse by Category
      </h2>
      
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const Icon = category.icon;
          const isActive = activeCategory === category.key;
          const count = counts[category.key] || 0;
          
          return (
            <Button
              key={category.key}
              variant={isActive ? "default" : "outline"}
              className="flex items-center gap-2"
              onClick={() => {
                onCategoryChange(category.key);
                console.log('Category filter changed to:', category.key);
              }}
              data-testid={`button-filter-${category.key}`}
            >
              <Icon className="w-4 h-4" />
              {category.label}
              {count > 0 && (
                <Badge variant="secondary" className="ml-1 text-xs">
                  {count}
                </Badge>
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
}