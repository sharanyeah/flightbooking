import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { CalendarIcon, Plane, Users, ArrowRightLeft, MapPin, Check, ChevronsUpDown, Plus, X } from "lucide-react";
import { format, addDays } from "date-fns";
import { cn } from "@/lib/utils";
import { useLocation } from "wouter";

interface PassengerCounts {
  adults: number;
  children: number;
  infants: number;
}

interface FlightLeg {
  from: string;
  to: string;
  departureDate: Date | undefined;
}

interface FlightSearchData {
  from: string;
  to: string;
  departureDate: Date | undefined;
  returnDate: Date | undefined;
  passengers: PassengerCounts;
  travelClass: string;
  tripType: 'roundtrip' | 'oneway' | 'multicity';
  multiCityLegs: FlightLeg[];
}

interface FlightSearchProps {
  onSearch: (searchData: FlightSearchData) => void;
  isLoading?: boolean;
}

const airports = [
  { code: 'JFK', name: 'New York (JFK)', city: 'New York' },
  { code: 'CDG', name: 'Paris (CDG)', city: 'Paris' },
  { code: 'LHR', name: 'London (LHR)', city: 'London' },
  { code: 'NRT', name: 'Tokyo (NRT)', city: 'Tokyo' },
  { code: 'BCN', name: 'Barcelona (BCN)', city: 'Barcelona' },
  { code: 'FCO', name: 'Rome (FCO)', city: 'Rome' },
  { code: 'LAX', name: 'Los Angeles (LAX)', city: 'Los Angeles' },
  { code: 'DXB', name: 'Dubai (DXB)', city: 'Dubai' },
  { code: 'SIN', name: 'Singapore (SIN)', city: 'Singapore' },
  { code: 'AMS', name: 'Amsterdam (AMS)', city: 'Amsterdam' },
];

const travelClasses = [
  { value: 'economy', label: 'Economy', description: 'Standard seating and service' },
  { value: 'premium-economy', label: 'Premium Economy', description: 'Extra legroom and enhanced service' },
  { value: 'business', label: 'Business Class', description: 'Lie-flat seats and premium dining' },
  { value: 'first', label: 'First Class', description: 'Ultimate luxury experience' },
];

// Airport Combobox Component
interface AirportComboboxProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  disabled?: boolean;
  excludeAirport?: string;
  "data-testid"?: string;
  className?: string;
}

function AirportCombobox({ 
  value, 
  onValueChange, 
  placeholder, 
  disabled = false, 
  excludeAirport,
  "data-testid": dataTestId,
  className
}: AirportComboboxProps) {
  const [open, setOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const filteredAirports = airports.filter(airport => {
    const matchesSearch = 
      airport.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      airport.city.toLowerCase().includes(searchValue.toLowerCase()) ||
      airport.code.toLowerCase().includes(searchValue.toLowerCase());
    const notExcluded = !excludeAirport || airport.code !== excludeAirport;
    return matchesSearch && notExcluded;
  });

  const selectedAirport = airports.find(airport => airport.code === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          className={cn("w-full justify-between h-12", className)}
          disabled={disabled}
          data-testid={dataTestId}
        >
          <div className="flex items-center">
            <MapPin className="w-4 h-4 mr-2 text-muted-foreground" />
            {selectedAirport ? selectedAirport.name : placeholder}
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80 p-0" align="start">
        <Command>
          <CommandInput 
            placeholder="Search airports..."
            value={searchValue}
            onValueChange={setSearchValue}
            className="h-11"
          />
          <CommandList>
            <CommandEmpty>No airport found.</CommandEmpty>
            <CommandGroup>
              {filteredAirports.map((airport) => (
                <CommandItem
                  key={airport.code}
                  value={airport.code}
                  onSelect={() => {
                    onValueChange(airport.code);
                    setOpen(false);
                  }}
                  className="flex items-center gap-2"
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === airport.code ? "opacity-100" : "opacity-0"
                    )}
                  />
                  <div className="flex-1">
                    <div className="font-medium">{airport.name}</div>
                    <div className="text-sm text-muted-foreground">{airport.city}</div>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

export default function FlightSearch({ onSearch, isLoading = false }: FlightSearchProps) {
  const [, setLocation] = useLocation(); // Use setLocation for navigation

  const [searchData, setSearchData] = useState<FlightSearchData>({
    from: '',
    to: '',
    departureDate: undefined,
    returnDate: undefined,
    passengers: { adults: 1, children: 0, infants: 0 },
    travelClass: 'economy',
    tripType: 'roundtrip',
    multiCityLegs: [
      { from: '', to: '', departureDate: undefined },
      { from: '', to: '', departureDate: undefined }
    ]
  });

  const [isPassengersOpen, setIsPassengersOpen] = useState(false);
  const [isDepartureDateOpen, setIsDepartureDateOpen] = useState(false);
  const [isReturnDateOpen, setIsReturnDateOpen] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

  const updatePassengerCount = (type: keyof PassengerCounts, increment: boolean) => {
    setSearchData(prev => {
      const newCount = increment ? prev.passengers[type] + 1 : prev.passengers[type] - 1;
      const newPassengers = {
        ...prev.passengers,
        [type]: Math.max(0, newCount)
      };

      // Validate passenger constraints
      const totalPassengers = newPassengers.adults + newPassengers.children + newPassengers.infants;
      const newErrors: string[] = [];

      if (newPassengers.adults < 1) {
        newErrors.push('At least one adult passenger is required.');
      }
      if (totalPassengers > 9) {
        newErrors.push('Maximum 9 passengers allowed.');
      }
      if (newPassengers.infants > newPassengers.adults) {
        newErrors.push('Number of infants cannot exceed number of adults.');
      }

      setErrors(newErrors);

      return {
        ...prev,
        passengers: newPassengers
      };
    });
  };

  const swapAirports = () => {
    setSearchData(prev => ({
      ...prev,
      from: prev.to,
      to: prev.from
    }));
  };

  const addMultiCityLeg = () => {
    setSearchData(prev => {
      if (prev.multiCityLegs.length >= 6) {
        setErrors(['Maximum 6 flight legs allowed.']);
        return prev;
      }
      return {
        ...prev,
        multiCityLegs: [...prev.multiCityLegs, { from: '', to: '', departureDate: undefined }]
      };
    });
  };

  const removeMultiCityLeg = (index: number) => {
    setSearchData(prev => ({
      ...prev,
      multiCityLegs: prev.multiCityLegs.filter((_, i) => i !== index)
    }));
  };

  const updateMultiCityLeg = (index: number, field: keyof FlightLeg, value: string | Date | undefined) => {
    setSearchData(prev => ({
      ...prev,
      multiCityLegs: prev.multiCityLegs.map((leg, i) => 
        i === index ? { ...leg, [field]: value } : leg
      )
    }));
  };

  const getTotalPassengers = () => {
    const { adults, children, infants } = searchData.passengers;
    return adults + children + infants;
  };

  const validateSearch = (): string[] => {
    const errors: string[] = [];
    const totalPassengers = getTotalPassengers();

    if (searchData.tripType === 'multicity') {
      // Validate multi-city legs
      if (searchData.multiCityLegs.length < 2) {
        errors.push('Multi-city trips require at least 2 flight legs.');
      }

      searchData.multiCityLegs.forEach((leg, index) => {
        if (!leg.from) {
          errors.push(`Flight ${index + 1}: Please select departure city.`);
        }
        if (!leg.to) {
          errors.push(`Flight ${index + 1}: Please select destination city.`);
        }
        if (!leg.departureDate) {
          errors.push(`Flight ${index + 1}: Please select departure date.`);
        }
        if (leg.from === leg.to && leg.from && leg.to) {
          errors.push(`Flight ${index + 1}: Departure and destination cities cannot be the same.`);
        }
      });
    } else {
      // Validate regular search
      if (!searchData.from) {
        errors.push('Please select departure city.');
      }
      if (!searchData.to) {
        errors.push('Please select destination city.');
      }
      if (!searchData.departureDate) {
        errors.push('Please select departure date.');
      }
      if (searchData.from === searchData.to && searchData.from && searchData.to) {
        errors.push('Departure and destination cities cannot be the same.');
      }
      if (searchData.tripType === 'roundtrip' && !searchData.returnDate) {
        errors.push('Please select a return date for round trip flights.');
      }
    }

    // Validate passengers
    if (totalPassengers === 0) {
      errors.push('Please select at least one passenger.');
    }
    if (searchData.passengers.adults < 1) {
      errors.push('At least one adult passenger is required.');
    }
    if (totalPassengers > 9) {
      errors.push('Maximum 9 passengers allowed.');
    }
    if (searchData.passengers.infants > searchData.passengers.adults) {
      errors.push('Number of infants cannot exceed number of adults.');
    }

    return errors;
  };

  const handleSearch = () => {
    const validationErrors = validateSearch();
    setErrors(validationErrors);

    if (validationErrors.length === 0) {
      console.log('Flight search initiated:', searchData);
      
      // Create URL parameters with search data
      const searchParams = new URLSearchParams();
      
      if (searchData.tripType === 'multicity') {
        searchParams.set('tripType', 'multicity');
        searchParams.set('legs', JSON.stringify(searchData.multiCityLegs.filter(leg => leg.from && leg.to)));
      } else {
        searchParams.set('tripType', searchData.tripType);
        searchParams.set('from', searchData.from);
        searchParams.set('to', searchData.to);
        if (searchData.departureDate) {
          searchParams.set('departureDate', searchData.departureDate.toISOString());
        }
        if (searchData.returnDate) {
          searchParams.set('returnDate', searchData.returnDate.toISOString());
        }
      }
      
      searchParams.set('adults', searchData.passengers.adults.toString());
      searchParams.set('children', searchData.passengers.children.toString());
      searchParams.set('infants', searchData.passengers.infants.toString());
      searchParams.set('travelClass', searchData.travelClass);
      
      // Navigate to the search results page with search parameters
      setLocation(`/flight/results?${searchParams.toString()}`);
      onSearch(searchData); // Keep onSearch for potential parent component handling
    }
  };

  return (
    <Card className="w-full max-w-6xl mx-auto" data-testid="flight-search-card">
      {/* Error Messages with aria-live for accessibility */}
      {errors.length > 0 && (
        <div 
          className="bg-destructive/15 border border-destructive text-destructive-foreground p-4 rounded-md mb-4 mx-6 mt-6"
          role="alert"
          aria-live="polite"
          data-testid="error-messages"
        >
          <h4 className="font-semibold mb-2">Please correct the following errors:</h4>
          <ul className="list-disc list-inside space-y-1">
            {errors.map((error, index) => (
              <li key={index} className="text-sm">{error}</li>
            ))}
          </ul>
        </div>
      )}

      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Plane className="w-6 h-6 text-primary" />
          Search Flights
          
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Trip Type Selection */}
        <div className="space-y-2" role="group" aria-labelledby="trip-type-label">
          <Label id="trip-type-label" className="text-base font-medium">Trip Type</Label>
          <div className="flex gap-2">
            {[
              { value: 'roundtrip', label: 'Round Trip' },
              { value: 'oneway', label: 'One Way' },
              { value: 'multicity', label: 'Multi-City' }
            ].map((type) => (
              <Button
                key={type.value}
                variant={searchData.tripType === type.value ? "default" : "outline"}
                onClick={() => setSearchData(prev => ({ ...prev, tripType: type.value as any }))}
                className="flex-1 sm:flex-none"
                data-testid={`button-trip-type-${type.value}`}
                aria-pressed={searchData.tripType === type.value}
              >
                {type.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Flight Routes - Single Trip or Multi-City */}
        {searchData.tripType === 'multicity' ? (
          <fieldset className="space-y-4" aria-labelledby="multicity-legend">
            <legend id="multicity-legend" className="text-base font-medium">Multi-City Flights</legend>

            {searchData.multiCityLegs.map((leg, index) => (
              <div key={index} className="p-4 border rounded-lg space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-medium">Flight {index + 1}</h4>
                  {searchData.multiCityLegs.length > 2 && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeMultiCityLeg(index)}
                      aria-label={`Remove flight ${index + 1}`}
                      data-testid={`button-remove-leg-${index}`}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* From Airport */}
                  <div className="space-y-2">
                    <Label className="text-base font-medium">From</Label>
                    <AirportCombobox
                      value={leg.from}
                      onValueChange={(value) => updateMultiCityLeg(index, 'from', value)}
                      placeholder="Select departure city"
                      excludeAirport={leg.to}
                      data-testid={`combobox-from-leg-${index}`}
                    />
                  </div>

                  {/* To Airport */}
                  <div className="space-y-2">
                    <Label className="text-base font-medium">To</Label>
                    <AirportCombobox
                      value={leg.to}
                      onValueChange={(value) => updateMultiCityLeg(index, 'to', value)}
                      placeholder="Select destination city"
                      excludeAirport={leg.from}
                      data-testid={`combobox-to-leg-${index}`}
                    />
                  </div>

                  {/* Departure Date */}
                  <div className="space-y-2">
                    <Label className="text-base font-medium">Departure Date</Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className="w-full justify-start text-left h-12"
                          data-testid={`button-departure-date-leg-${index}`}
                        >
                          <CalendarIcon className="w-4 h-4 mr-2 text-muted-foreground" />
                          {leg.departureDate ? 
                            format(leg.departureDate, "EEE, MMM dd, yyyy") : 
                            "Select date"
                          }
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={leg.departureDate}
                          onSelect={(date) => updateMultiCityLeg(index, 'departureDate', date)}
                          disabled={(date) => {
                            // Disable dates before today or before previous leg's date
                            const prevLegDate = index > 0 ? searchData.multiCityLegs[index - 1].departureDate : null;
                            const minDate = prevLegDate || new Date();
                            return date < minDate;
                          }}
                          initialFocus
                          data-testid={`calendar-departure-leg-${index}`}
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                </div>
              </div>
            ))}

            {/* Add Flight Leg Button */}
            {searchData.multiCityLegs.length < 6 && (
              <Button
                variant="outline"
                onClick={addMultiCityLeg}
                className="w-full"
                data-testid="button-add-leg"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Another Flight
              </Button>
            )}
          </fieldset>
        ) : (
          /* Single Trip - Round Trip or One Way */
          <fieldset className="space-y-4" aria-labelledby="single-trip-legend">
            <legend id="single-trip-legend" className="sr-only">Flight Route</legend>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 relative">
              {/* From Airport */}
              <div className="space-y-2 md:col-span-1">
                <Label className="text-base font-medium">From</Label>
                <AirportCombobox
                  value={searchData.from}
                  onValueChange={(value) => setSearchData(prev => ({ ...prev, from: value }))}
                  placeholder="Select departure city"
                  excludeAirport={searchData.to}
                  data-testid="combobox-from"
                />
              </div>

              

              {/* To Airport */}
              <div className="space-y-2 md:col-span-1">
                <Label className="text-base font-medium">To</Label>
                <AirportCombobox
                  value={searchData.to}
                  onValueChange={(value) => setSearchData(prev => ({ ...prev, to: value }))}
                  placeholder="Select destination city"
                  excludeAirport={searchData.from}
                  data-testid="combobox-to"
                />
              </div>
            </div>
          </fieldset>
        )}

        {/* Date Selection - Only for Round Trip and One Way */}
        {searchData.tripType !== 'multicity' && (
        <fieldset className="space-y-4" aria-labelledby="date-selection-legend">
          <legend id="date-selection-legend" className="sr-only">Travel Dates</legend>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Departure Date */}
          <div className="space-y-2">
            <Label className="text-base font-medium">Departure Date</Label>
            <Popover open={isDepartureDateOpen} onOpenChange={setIsDepartureDateOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left h-12"
                  aria-expanded={isDepartureDateOpen}
                  data-testid="button-departure-date"
                >
                  <CalendarIcon className="w-4 h-4 mr-2 text-muted-foreground" />
                  {searchData.departureDate ? 
                    format(searchData.departureDate, "EEE, MMM dd, yyyy") : 
                    "Select departure date"
                  }
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={searchData.departureDate}
                  onSelect={(date) => {
                    setSearchData(prev => ({ ...prev, departureDate: date }));
                    setIsDepartureDateOpen(false);
                  }}
                  disabled={(date) => date < new Date()}
                  initialFocus
                  data-testid="calendar-departure"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Return Date */}
          {searchData.tripType === 'roundtrip' && (
            <div className="space-y-2">
              <Label className="text-base font-medium">Return Date</Label>
              <Popover open={isReturnDateOpen} onOpenChange={setIsReturnDateOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left h-12"
                    aria-expanded={isReturnDateOpen}
                    data-testid="button-return-date"
                  >
                    <CalendarIcon className="w-4 h-4 mr-2 text-muted-foreground" />
                    {searchData.returnDate ? 
                      format(searchData.returnDate, "EEE, MMM dd, yyyy") : 
                      "Select return date"
                    }
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={searchData.returnDate}
                    onSelect={(date) => {
                      setSearchData(prev => ({ ...prev, returnDate: date }));
                      setIsReturnDateOpen(false);
                    }}
                    disabled={(date) => {
                      const minDate = searchData.departureDate || new Date();
                      return date < minDate;
                    }}
                    initialFocus
                    data-testid="calendar-return"
                  />
                </PopoverContent>
              </Popover>
            </div>
          )}
          </div>
        </fieldset>
        )}

        {/* Passengers and Class Selection */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Passengers */}
          <div className="space-y-2">
            <Label className="text-base font-medium">Passengers</Label>
            <Popover open={isPassengersOpen} onOpenChange={setIsPassengersOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left h-12"
                  aria-expanded={isPassengersOpen}
                  data-testid="button-passengers"
                >
                  <Users className="w-4 h-4 mr-2 text-muted-foreground" />
                  {getTotalPassengers()} passenger{getTotalPassengers() !== 1 ? 's' : ''}
                  <span className="ml-2 text-sm text-muted-foreground">
                    ({searchData.passengers.adults} adult{searchData.passengers.adults !== 1 ? 's' : ''}
                    {searchData.passengers.children > 0 && `, ${searchData.passengers.children} child${searchData.passengers.children !== 1 ? 'ren' : ''}`}
                    {searchData.passengers.infants > 0 && `, ${searchData.passengers.infants} infant${searchData.passengers.infants !== 1 ? 's' : ''}`})
                  </span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-4" align="start">
                <div className="space-y-4">
                  {/* Adults */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Adults</div>
                      <div className="text-sm text-muted-foreground">Age 12+</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updatePassengerCount('adults', false)}
                        disabled={searchData.passengers.adults <= 1}
                        aria-label="Decrease adult count"
                        data-testid="button-adults-decrease"
                      >
                        -
                      </Button>
                      <span className="w-8 text-center" data-testid="count-adults">
                        {searchData.passengers.adults}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updatePassengerCount('adults', true)}
                        disabled={searchData.passengers.adults >= 9}
                        aria-label="Increase adult count"
                        data-testid="button-adults-increase"
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  {/* Children */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Children</div>
                      <div className="text-sm text-muted-foreground">Age 2-11</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updatePassengerCount('children', false)}
                        disabled={searchData.passengers.children <= 0}
                        aria-label="Decrease children count"
                        data-testid="button-children-decrease"
                      >
                        -
                      </Button>
                      <span className="w-8 text-center" data-testid="count-children">
                        {searchData.passengers.children}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updatePassengerCount('children', true)}
                        disabled={searchData.passengers.children >= 8}
                        aria-label="Increase children count"
                        data-testid="button-children-increase"
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  {/* Infants */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Infants</div>
                      <div className="text-sm text-muted-foreground">Under 2</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updatePassengerCount('infants', false)}
                        disabled={searchData.passengers.infants <= 0}
                        aria-label="Decrease infants count"
                        data-testid="button-infants-decrease"
                      >
                        -
                      </Button>
                      <span className="w-8 text-center" data-testid="count-infants">
                        {searchData.passengers.infants}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => updatePassengerCount('infants', true)}
                        disabled={searchData.passengers.infants >= searchData.passengers.adults}
                        aria-label="Increase infants count"
                        data-testid="button-infants-increase"
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <Button
                    onClick={() => setIsPassengersOpen(false)}
                    className="w-full"
                    data-testid="button-passengers-done"
                  >
                    Done
                  </Button>
                </div>
              </PopoverContent>
            </Popover>
          </div>

          {/* Travel Class */}
          <div className="space-y-2">
            <Label htmlFor="travel-class" className="text-base font-medium">Class</Label>
            <Select
              value={searchData.travelClass}
              onValueChange={(value) => setSearchData(prev => ({ ...prev, travelClass: value }))}
            >
              <SelectTrigger className="h-12" data-testid="select-travel-class">
                <SelectValue placeholder="Select travel class" />
              </SelectTrigger>
              <SelectContent>
                {travelClasses.map((travelClass) => (
                  <SelectItem key={travelClass.value} value={travelClass.value}>
                    <div>
                      <div className="font-medium">{travelClass.label}</div>
                      <div className="text-sm text-muted-foreground">{travelClass.description}</div>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Search Button */}
        <div className="pt-4">
          <Button
            onClick={handleSearch}
            disabled={isLoading}
            className="w-full h-12 text-lg font-semibold"
            data-testid="button-search-flights"
          >
            {isLoading ? 'Searching...' : 'Search Flights'}
            <Plane className="w-5 h-5 ml-2" />
          </Button>
        </div>

        {/* Quick Tips */}
        <div className="bg-secondary/50 rounded-lg p-4">
          <h3 className="font-medium mb-2">Quick Tips</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Use calendar to select your travel dates</li>
            <li>• Round trip flights are usually cheaper than one-way</li>
            <li>• Book at least 3-4 weeks in advance for better prices</li>
            <li>• Compare different travel classes for the best value</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}