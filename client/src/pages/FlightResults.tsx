
import { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'wouter';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Plane, Clock, Star, Filter, Eye, Volume2, SlidersHorizontal, MapPin, Users, Calendar } from 'lucide-react';
import { flightData } from '@shared/travel-data';
import TravelCard from '@/components/TravelCard';
import { format } from 'date-fns';

interface SortOption {
  value: string;
  label: string;
  sortFn: (a: any, b: any) => number;
}

interface SearchCriteria {
  tripType: string;
  from: string;
  to: string;
  departureDate: Date | null;
  returnDate: Date | null;
  adults: number;
  children: number;
  infants: number;
  travelClass: string;
  legs?: Array<{from: string; to: string; departureDate: string}>;
}

export default function FlightResults() {
  const [location, setLocation] = useLocation();
  const [highContrast, setHighContrast] = useState(false);
  const [sortBy, setSortBy] = useState('price-low');
  const [filterByProvider, setFilterByProvider] = useState('all');
  const [filterByRating, setFilterByRating] = useState('all');
  const [searchCriteria, setSearchCriteria] = useState<SearchCriteria | null>(null);

  // Parse URL parameters to get search criteria
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    
    if (urlParams.has('tripType')) {
      const criteria: SearchCriteria = {
        tripType: urlParams.get('tripType') || 'roundtrip',
        from: urlParams.get('from') || '',
        to: urlParams.get('to') || '',
        departureDate: urlParams.get('departureDate') ? new Date(urlParams.get('departureDate')!) : null,
        returnDate: urlParams.get('returnDate') ? new Date(urlParams.get('returnDate')!) : null,
        adults: parseInt(urlParams.get('adults') || '1'),
        children: parseInt(urlParams.get('children') || '0'),
        infants: parseInt(urlParams.get('infants') || '0'),
        travelClass: urlParams.get('travelClass') || 'economy'
      };

      // Handle multi-city legs if present
      if (criteria.tripType === 'multicity' && urlParams.has('legs')) {
        try {
          criteria.legs = JSON.parse(urlParams.get('legs') || '[]');
        } catch (e) {
          console.error('Failed to parse multi-city legs:', e);
        }
      }

      setSearchCriteria(criteria);
    }
  }, [location]);

  // Text-to-speech function for accessibility
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);
    }
  };

  // Sort options
  const sortOptions: SortOption[] = [
    {
      value: 'price-low',
      label: 'Price: Low to High',
      sortFn: (a, b) => a.price - b.price
    },
    {
      value: 'price-high',
      label: 'Price: High to Low',
      sortFn: (a, b) => b.price - a.price
    },
    {
      value: 'rating',
      label: 'Rating: High to Low',
      sortFn: (a, b) => (b.rating || 0) - (a.rating || 0)
    },
    {
      value: 'duration',
      label: 'Duration: Short to Long',
      sortFn: (a, b) => {
        const getDurationMinutes = (duration: string) => {
          const match = duration.match(/(\d+)h\s*(\d+)?m/);
          if (match) {
            const hours = parseInt(match[1]) || 0;
            const minutes = parseInt(match[2]) || 0;
            return hours * 60 + minutes;
          }
          return 0;
        };
        return getDurationMinutes(a.duration || '') - getDurationMinutes(b.duration || '');
      }
    }
  ];

  // Get unique providers and ratings for filters
  const uniqueProviders = useMemo(() => {
    const providers = [...new Set(flightData.map(flight => flight.provider))];
    return providers.sort();
  }, []);

  const ratingOptions = [
    { value: 'all', label: 'All Ratings' },
    { value: '4.5', label: '4.5+ Stars' },
    { value: '4.0', label: '4.0+ Stars' },
    { value: '3.5', label: '3.5+ Stars' }
  ];

  // Filter and sort flights based on search criteria
  const filteredAndSortedFlights = useMemo(() => {
    let filtered = flightData;

    // Apply search criteria filtering
    if (searchCriteria) {
      if (searchCriteria.tripType === 'multicity' && searchCriteria.legs) {
        // For multi-city, show flights that match any of the legs
        const searchDestinations = searchCriteria.legs.map(leg => leg.to.toLowerCase());
        filtered = filtered.filter(flight => 
          searchDestinations.some(dest => 
            flight.destination.toLowerCase().includes(dest) ||
            flight.title.toLowerCase().includes(dest)
          )
        );
      } else {
        // For regular trips, filter by from/to criteria with more flexible matching
        if (searchCriteria.to || searchCriteria.from) {
          filtered = filtered.filter(flight => {
            const flightTitle = flight.title.toLowerCase();
            const flightDest = flight.destination.toLowerCase();
            
            // Map airport codes to city names for better matching
            const airportToCity: Record<string, string> = {
              'jfk': 'new york',
              'cdg': 'paris', 
              'lhr': 'london',
              'nrt': 'tokyo',
              'bcn': 'barcelona',
              'fco': 'rome',
              'lax': 'los angeles',
              'dxb': 'dubai',
              'sin': 'singapore',
              'ams': 'amsterdam'
            };
            
            const searchTo = searchCriteria.to?.toLowerCase() || '';
            const searchFrom = searchCriteria.from?.toLowerCase() || '';
            
            const searchToCity = airportToCity[searchTo] || searchTo;
            const searchFromCity = airportToCity[searchFrom] || searchFrom;
            
            // Check if flight matches the search destination or origin
            const matchesDestination = !searchTo || 
              flightDest.includes(searchToCity) || 
              flightTitle.includes(searchToCity) ||
              flightDest.includes(searchTo) || 
              flightTitle.includes(searchTo);
              
            const matchesOrigin = !searchFrom || 
              flightTitle.includes(searchFromCity) || 
              flightTitle.includes(searchFrom);
            
            return matchesDestination && matchesOrigin;
          });
        }
      }
    }

    // Apply provider filter
    if (filterByProvider !== 'all') {
      filtered = filtered.filter(flight => flight.provider === filterByProvider);
    }

    // Apply rating filter
    if (filterByRating !== 'all') {
      const minRating = parseFloat(filterByRating);
      filtered = filtered.filter(flight => (flight.rating || 0) >= minRating);
    }

    // Apply sorting
    const currentSort = sortOptions.find(option => option.value === sortBy);
    if (currentSort) {
      filtered = [...filtered].sort(currentSort.sortFn);
    }

    return filtered;
  }, [sortBy, filterByProvider, filterByRating, searchCriteria]);

  // Apply high contrast styles
  const containerClass = highContrast 
    ? 'min-h-screen bg-white text-black p-4' 
    : 'min-h-screen bg-background p-4';

  const cardClass = highContrast
    ? 'bg-white border-4 border-black text-black'
    : '';

  return (
    <div className={containerClass}>
      <div className="max-w-6xl mx-auto">
        {/* Accessibility Controls */}
        <div className="flex gap-2 mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setHighContrast(!highContrast)}
            className="flex items-center gap-2"
            aria-label={highContrast ? 'Disable high contrast' : 'Enable high contrast'}
          >
            <Eye className="h-4 w-4" />
            {highContrast ? 'Normal' : 'High'} Contrast
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => speakText(`Flight search results. Found ${filteredAndSortedFlights.length} flights available. Use the filters and sorting options to refine your search.`)}
            className="flex items-center gap-2"
          >
            <Volume2 className="h-4 w-4" />
            Read Results Summary
          </Button>
        </div>

        {/* Navigation */}
        <Button onClick={() => setLocation('/')} className="mb-6" size="lg">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Search
        </Button>

        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2 flex items-center">
            <Plane className="h-8 w-8 mr-3 text-primary" />
            Flight Search Results
          </h1>
          <p className="text-muted-foreground text-lg">
            Found {filteredAndSortedFlights.length} flights matching your criteria
          </p>
        </div>

        {/* Search Summary Card */}
        {searchCriteria && (
          <Card className={`mb-6 ${cardClass}`}>
            <CardHeader>
              <CardTitle className="flex items-center">
                <SlidersHorizontal className="h-5 w-5 mr-2" />
                Your Search Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                {/* Trip Type and Route */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Trip Type:</span> 
                    <Badge variant="outline">
                      {searchCriteria.tripType === 'multicity' ? 'Multi-City' : 
                       searchCriteria.tripType === 'oneway' ? 'One Way' : 'Round Trip'}
                    </Badge>
                  </div>
                  
                  {searchCriteria.tripType === 'multicity' && searchCriteria.legs ? (
                    <div className="space-y-1">
                      <span className="font-medium">Routes:</span>
                      {searchCriteria.legs.map((leg, index) => (
                        <div key={index} className="text-muted-foreground">
                          {index + 1}. {leg.from} → {leg.to}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div>
                      <span className="font-medium">Route:</span> 
                      <span className="text-muted-foreground"> {searchCriteria.from} → {searchCriteria.to}</span>
                    </div>
                  )}
                </div>

                {/* Dates */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Travel Dates:</span>
                  </div>
                  
                  {searchCriteria.tripType === 'multicity' && searchCriteria.legs ? (
                    <div className="space-y-1">
                      {searchCriteria.legs.map((leg, index) => (
                        <div key={index} className="text-muted-foreground text-xs">
                          {index + 1}. {leg.departureDate ? format(new Date(leg.departureDate), 'MMM dd, yyyy') : 'Date TBD'}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-1">
                      {searchCriteria.departureDate && (
                        <div className="text-muted-foreground">
                          Departure: {format(searchCriteria.departureDate, 'EEE, MMM dd, yyyy')}
                        </div>
                      )}
                      {searchCriteria.returnDate && (
                        <div className="text-muted-foreground">
                          Return: {format(searchCriteria.returnDate, 'EEE, MMM dd, yyyy')}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Passengers and Class */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">Passengers:</span>
                  </div>
                  <div className="text-muted-foreground space-y-1">
                    <div>{searchCriteria.adults} Adult{searchCriteria.adults !== 1 ? 's' : ''}</div>
                    {searchCriteria.children > 0 && (
                      <div>{searchCriteria.children} Child{searchCriteria.children !== 1 ? 'ren' : ''}</div>
                    )}
                    {searchCriteria.infants > 0 && (
                      <div>{searchCriteria.infants} Infant{searchCriteria.infants !== 1 ? 's' : ''}</div>
                    )}
                    <div className="pt-1">
                      <Badge variant="outline" className="text-xs">
                        {searchCriteria.travelClass.charAt(0).toUpperCase() + searchCriteria.travelClass.slice(1)} Class
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge variant="secondary">Showing relevant flights</Badge>
                <Badge variant="secondary">Best prices available</Badge>
                {filteredAndSortedFlights.length > 0 && (
                  <Badge variant="secondary">{filteredAndSortedFlights.length} flights found</Badge>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filters and Sorting */}
        <Card className={`mb-6 ${cardClass}`}>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="h-5 w-5 mr-2" />
              Filter & Sort Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              {/* Sort By */}
              <div className="space-y-2">
                <label htmlFor="sort-by" className="text-sm font-medium">Sort By</label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger id="sort-by">
                    <SelectValue placeholder="Sort flights" />
                  </SelectTrigger>
                  <SelectContent>
                    {sortOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Filter by Provider */}
              <div className="space-y-2">
                <label htmlFor="filter-provider" className="text-sm font-medium">Airline</label>
                <Select value={filterByProvider} onValueChange={setFilterByProvider}>
                  <SelectTrigger id="filter-provider">
                    <SelectValue placeholder="All airlines" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Airlines</SelectItem>
                    {uniqueProviders.map((provider) => (
                      <SelectItem key={provider} value={provider}>
                        {provider}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Filter by Rating */}
              <div className="space-y-2">
                <label htmlFor="filter-rating" className="text-sm font-medium">Rating</label>
                <Select value={filterByRating} onValueChange={setFilterByRating}>
                  <SelectTrigger id="filter-rating">
                    <SelectValue placeholder="All ratings" />
                  </SelectTrigger>
                  <SelectContent>
                    {ratingOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Summary */}
        <div className="mb-6 flex items-center justify-between">
          <div className="text-lg font-medium">
            {filteredAndSortedFlights.length} flights found
          </div>
          <div className="text-sm text-muted-foreground">
            Sorted by {sortOptions.find(opt => opt.value === sortBy)?.label || 'Price'}
          </div>
        </div>

        {/* No Results Message */}
        {filteredAndSortedFlights.length === 0 && (
          <Card className={cardClass}>
            <CardContent className="text-center py-12">
              <Plane className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No flights found</h3>
              {searchCriteria ? (
                <p className="text-muted-foreground mb-4">
                  No flights available for your search from <strong>{searchCriteria.from}</strong> to <strong>{searchCriteria.to}</strong>.
                  <br />Try adjusting your destination or search dates.
                </p>
              ) : (
                <p className="text-muted-foreground mb-4">
                  Try adjusting your filters or search criteria
                </p>
              )}
              <div className="space-x-2">
                <Button onClick={() => setLocation('/')} variant="outline">
                  New Search
                </Button>
                {searchCriteria && (
                  <Button onClick={() => {
                    setFilterByProvider('all');
                    setFilterByRating('all');
                  }} variant="outline">
                    Clear Filters
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Flight Results Grid */}
        {filteredAndSortedFlights.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAndSortedFlights.map((flight) => (
              <div key={flight.id} className={`transition-all duration-300 hover:scale-105 ${cardClass}`}>
                <TravelCard
                  option={flight}
                  onClick={() => setLocation(`/flight/${flight.id}`)}
                />
                <div className="p-4 bg-secondary/10 rounded-b-lg">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{flight.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-current" />
                      <span>{flight.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Booking Tips */}
        <Card className={`mt-8 ${cardClass}`}>
          <CardHeader>
            <CardTitle>Booking Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-medium mb-2">Best Time to Book</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• Book 3-4 weeks in advance for best prices</li>
                  <li>• Tuesday and Wednesday flights are often cheaper</li>
                  <li>• Consider flexible dates for better deals</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-2">What's Included</h4>
                <ul className="space-y-1 text-muted-foreground">
                  <li>• All flights include basic carry-on</li>
                  <li>• Seat selection available during booking</li>
                  <li>• 24-hour free cancellation policy</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
