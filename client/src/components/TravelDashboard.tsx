import { useState, useMemo } from "react";
import TravelCard from "./TravelCard";
import CategoryFilter, { CategoryType } from "./CategoryFilter";
import FlightSearch from "./FlightSearch";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import { allTravelData, type TravelOption } from "@shared/travel-data";

export default function TravelDashboard() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter and search logic
  const filteredData = useMemo(() => {
    let filtered = allTravelData;

    // Filter by category
    if (activeCategory !== 'all') {
      filtered = filtered.filter(item => item.type === activeCategory);
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(item =>
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.destination.toLowerCase().includes(query) ||
        item.provider.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [activeCategory, searchQuery]);

  // Get counts for each category
  const categoryCounts = useMemo(() => ({
    all: allTravelData.length,
    flight: allTravelData.filter(item => item.type === 'flight').length,
    hotel: allTravelData.filter(item => item.type === 'hotel').length,
    car: allTravelData.filter(item => item.type === 'car').length,
    activity: allTravelData.filter(item => item.type === 'activity').length,
  }), []);

  const handleBookingClick = (option: TravelOption) => {
    const action = option.type === 'flight' ? 'Flight booked' :
                  option.type === 'hotel' ? 'Hotel reserved' :
                  option.type === 'car' ? 'Car rented' :
                  'Activity added';
    
    console.log(`${action}:`, option);
    alert(`${action}! ${option.title} - $${option.price} ${option.currency}\n\nProvider: ${option.provider}\nDestination: ${option.destination}`);
  };

  const handleFlightSearch = (searchData: any) => {
    console.log('Flight search initiated:', searchData);
    // Simulate search results
    alert(`Flight search completed!\n\nFrom: ${searchData.from} to ${searchData.to}\nDeparture: ${searchData.departureDate}\nTrip Type: ${searchData.tripType}\nPassengers: ${searchData.passengers.adults} adults, ${searchData.passengers.children} children, ${searchData.passengers.infants} infants\nClass: ${searchData.travelClass}`);
  };

  return (
    <div className="container mx-auto px-4 py-8" data-testid="dashboard-main">
      {/* Flight Search Component */}
      <div className="mb-12">
        <FlightSearch onSearch={handleFlightSearch} isLoading={false} />
      </div>

      {/* Divider */}
      <div className="border-b border-border mb-8"></div>

      {/* Browse Existing Travel Options */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Browse Travel Options</h2>
        <p className="text-muted-foreground mb-6">Discover amazing deals on flights, hotels, cars, and activities</p>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
        <Input
          type="search"
          placeholder="Search destinations, hotels, activities..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            console.log('Search query updated:', e.target.value);
          }}
          className="pl-10"
          data-testid="input-search"
        />
      </div>

      {/* Category Filter */}
      <CategoryFilter
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
        counts={categoryCounts}
      />

      {/* Results Summary */}
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm text-muted-foreground">
            Showing {filteredData.length} result{filteredData.length !== 1 ? 's' : ''}
          </span>
        </div>
        {searchQuery && (
          <Badge variant="outline" data-testid="badge-search-query">
            "{searchQuery}"
          </Badge>
        )}
        {activeCategory !== 'all' && (
          <Badge variant="secondary" data-testid="badge-active-category">
            {activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}
          </Badge>
        )}
      </div>

      {/* Travel Cards Grid */}
      {filteredData.length > 0 ? (
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-testid="grid-travel-cards"
        >
          {filteredData.map((option) => (
            <TravelCard
              key={option.id}
              option={option}
              onClick={() => handleBookingClick(option)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12" data-testid="no-results">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">No results found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}

      {/* Stats Footer */}
      <div className="mt-12 bg-secondary/50 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4 text-center">Travel Options Available</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-primary">{categoryCounts.flight}</div>
            <div className="text-sm text-muted-foreground">Flight Routes</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">{categoryCounts.hotel}</div>
            <div className="text-sm text-muted-foreground">Hotel Options</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">{categoryCounts.car}</div>
            <div className="text-sm text-muted-foreground">Car Rentals</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">{categoryCounts.activity}</div>
            <div className="text-sm text-muted-foreground">Activities</div>
          </div>
        </div>
      </div>
    </div>
  );
}