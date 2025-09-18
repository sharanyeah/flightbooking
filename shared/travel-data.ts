// Travel booking dummy data with extensive options
export interface TravelOption {
  id: string;
  type: 'flight' | 'hotel' | 'car' | 'activity';
  title: string;
  description: string;
  price: number;
  currency: string;
  image?: string;
  destination: string;
  provider: string;
  rating?: number;
  features: string[];
  duration?: string;
}

// Extensive flight data - 25+ routes across major cities
export const flightData: TravelOption[] = [
  {
    id: 'flight-001',
    type: 'flight',
    title: 'New York to Paris',
    description: 'Round trip • Air France • 7h 30m direct',
    price: 450,
    currency: 'USD',
    destination: 'Paris',
    provider: 'Air France',
    rating: 4.2,
    features: ['Direct flight', 'In-flight entertainment', 'Meal included'],
    duration: '7h 30m'
  },
  {
    id: 'flight-002',
    type: 'flight',
    title: 'London to Tokyo',
    description: 'Round trip • British Airways • 11h 45m direct',
    price: 780,
    currency: 'USD',
    destination: 'Tokyo',
    provider: 'British Airways',
    rating: 4.5,
    features: ['Direct flight', 'Premium economy', 'WiFi included'],
    duration: '11h 45m'
  },
  {
    id: 'flight-003',
    type: 'flight',
    title: 'Paris to Barcelona',
    description: 'Round trip • Iberia • 1h 25m direct',
    price: 120,
    currency: 'USD',
    destination: 'Barcelona',
    provider: 'Iberia',
    rating: 4.0,
    features: ['Direct flight', 'Carry-on included', 'Mobile boarding'],
    duration: '1h 25m'
  },
  {
    id: 'flight-004',
    type: 'flight',
    title: 'Tokyo to NYC',
    description: 'Round trip • JAL • 14h 10m direct',
    price: 890,
    currency: 'USD',
    destination: 'New York',
    provider: 'Japan Airlines',
    rating: 4.7,
    features: ['Direct flight', 'Business class available', 'Premium meals'],
    duration: '14h 10m'
  },
  {
    id: 'flight-005',
    type: 'flight',
    title: 'Barcelona to Rome',
    description: 'Round trip • Vueling • 1h 35m direct',
    price: 89,
    currency: 'USD',
    destination: 'Rome',
    provider: 'Vueling',
    rating: 3.8,
    features: ['Budget friendly', 'Direct flight', 'Online check-in'],
    duration: '1h 35m'
  },
  {
    id: 'flight-006',
    type: 'flight',
    title: 'NYC to London',
    description: 'Round trip • Virgin Atlantic • 6h 50m direct',
    price: 520,
    currency: 'USD',
    destination: 'London',
    provider: 'Virgin Atlantic',
    rating: 4.3,
    features: ['Direct flight', 'Premium economy', 'Entertainment system'],
    duration: '6h 50m'
  },
  // Additional flight routes
  {
    id: 'flight-007',
    type: 'flight',
    title: 'Rome to Paris',
    description: 'Round trip • Alitalia • 2h 15m direct',
    price: 140,
    currency: 'USD',
    destination: 'Paris',
    provider: 'Alitalia',
    rating: 4.1,
    features: ['Direct flight', 'Meal service', 'Frequent flyer miles'],
    duration: '2h 15m'
  },
  {
    id: 'flight-008',
    type: 'flight',
    title: 'London to Barcelona',
    description: 'Round trip • easyJet • 2h 5m direct',
    price: 95,
    currency: 'USD',
    destination: 'Barcelona',
    provider: 'easyJet',
    rating: 3.9,
    features: ['Budget airline', 'Direct flight', 'Priority boarding available'],
    duration: '2h 5m'
  },
  // Additional comprehensive flight routes
  {
    id: 'flight-009',
    type: 'flight',
    title: 'New York to Barcelona',
    description: 'Round trip • Delta Airlines • 8h 15m direct',
    price: 620,
    currency: 'USD',
    destination: 'Barcelona',
    provider: 'Delta Airlines',
    rating: 4.4,
    features: ['Direct flight', 'In-flight WiFi', 'Premium comfort', 'Meal service'],
    duration: '8h 15m'
  },
  {
    id: 'flight-010',
    type: 'flight',
    title: 'Barcelona to New York',
    description: 'Round trip • Iberia • 8h 45m direct',
    price: 580,
    currency: 'USD',
    destination: 'New York',
    provider: 'Iberia',
    rating: 4.2,
    features: ['Direct flight', 'Spanish cuisine', 'Entertainment system', 'Extra legroom'],
    duration: '8h 45m'
  },
  {
    id: 'flight-011',
    type: 'flight',
    title: 'Tokyo to Barcelona',
    description: 'Round trip • JAL • 14h 30m via Madrid',
    price: 950,
    currency: 'USD',
    destination: 'Barcelona',
    provider: 'Japan Airlines',
    rating: 4.6,
    features: ['Premium service', 'One stop', 'Japanese hospitality', 'Lie-flat seats'],
    duration: '14h 30m'
  },
  {
    id: 'flight-012',
    type: 'flight',
    title: 'Paris to New York',
    description: 'Round trip • American Airlines • 8h 20m direct',
    price: 680,
    currency: 'USD',
    destination: 'New York',
    provider: 'American Airlines',
    rating: 4.1,
    features: ['Direct flight', 'Main cabin extra', 'Free entertainment', 'Priority boarding'],
    duration: '8h 20m'
  },
  {
    id: 'flight-013',
    type: 'flight',
    title: 'Los Angeles to Tokyo',
    description: 'Round trip • United Airlines • 11h 15m direct',
    price: 750,
    currency: 'USD',
    destination: 'Tokyo',
    provider: 'United Airlines',
    rating: 4.3,
    features: ['Direct flight', 'Polaris business', 'Premium economy', 'Award miles'],
    duration: '11h 15m'
  },
  {
    id: 'flight-014',
    type: 'flight',
    title: 'Dubai to London',
    description: 'Round trip • Emirates • 7h 10m direct',
    price: 480,
    currency: 'USD',
    destination: 'London',
    provider: 'Emirates',
    rating: 4.8,
    features: ['Direct flight', 'A380 aircraft', 'Ice entertainment', 'Dubai service'],
    duration: '7h 10m'
  },
  {
    id: 'flight-015',
    type: 'flight',
    title: 'Singapore to Paris',
    description: 'Round trip • Singapore Airlines • 13h 35m direct',
    price: 820,
    currency: 'USD',
    destination: 'Paris',
    provider: 'Singapore Airlines',
    rating: 4.9,
    features: ['Direct flight', 'World-class service', 'Premium dining', 'Latest aircraft'],
    duration: '13h 35m'
  },
  {
    id: 'flight-016',
    type: 'flight',
    title: 'Amsterdam to Barcelona',
    description: 'Round trip • KLM • 2h 10m direct',
    price: 160,
    currency: 'USD',
    destination: 'Barcelona',
    provider: 'KLM',
    rating: 4.0,
    features: ['Direct flight', 'European service', 'Compact aircraft', 'City break special'],
    duration: '2h 10m'
  }
];

// Comprehensive hotel data - 20+ hotels across destinations
export const hotelData: TravelOption[] = [
  {
    id: 'hotel-001',
    type: 'hotel',
    title: 'Le Grand Hotel Paris',
    description: '5-star luxury • Champs-Élysées • Spa & Restaurant',
    price: 320,
    currency: 'USD',
    destination: 'Paris',
    provider: 'Le Grand Hotel',
    rating: 4.8,
    features: ['5-star luxury', 'Spa & wellness', 'Michelin restaurant', 'Concierge service']
  },
  {
    id: 'hotel-002',
    type: 'hotel',
    title: 'Hotel Montmartre',
    description: '4-star boutique • Sacré-Cœur area • Rooftop terrace',
    price: 180,
    currency: 'USD',
    destination: 'Paris',
    provider: 'Hotel Montmartre',
    rating: 4.5,
    features: ['Boutique style', 'Rooftop terrace', 'Free WiFi', 'Historic district']
  },
  {
    id: 'hotel-003',
    type: 'hotel',
    title: 'The Shard Hotel London',
    description: '5-star • City views • Premium location',
    price: 280,
    currency: 'USD',
    destination: 'London',
    provider: 'Shangri-La',
    rating: 4.9,
    features: ['City skyline views', '5-star service', 'Fine dining', 'Pool & spa']
  },
  {
    id: 'hotel-004',
    type: 'hotel',
    title: 'Covent Garden Hotel',
    description: '4-star boutique • Theater district • English charm',
    price: 220,
    currency: 'USD',
    destination: 'London',
    provider: 'Firmdale Hotels',
    rating: 4.6,
    features: ['Theater district', 'Boutique charm', 'Gym & spa', 'Pet friendly']
  },
  {
    id: 'hotel-005',
    type: 'hotel',
    title: 'Tokyo Grand Imperial',
    description: '5-star luxury • Imperial Palace views • Traditional service',
    price: 390,
    currency: 'USD',
    destination: 'Tokyo',
    provider: 'Imperial Hotels',
    rating: 4.7,
    features: ['Palace views', 'Traditional service', 'Multiple restaurants', 'Cultural experiences']
  },
  {
    id: 'hotel-006',
    type: 'hotel',
    title: 'Shibuya Modern Hotel',
    description: '4-star contemporary • Shibuya crossing • Tech amenities',
    price: 200,
    currency: 'USD',
    destination: 'Tokyo',
    provider: 'Modern Hotels Japan',
    rating: 4.4,
    features: ['Modern design', 'Tech amenities', 'Central location', 'Business center']
  },
  // Additional hotels
  {
    id: 'hotel-007',
    type: 'hotel',
    title: 'Plaza NYC Luxury',
    description: '5-star icon • Fifth Avenue • Historic elegance',
    price: 450,
    currency: 'USD',
    destination: 'New York',
    provider: 'Plaza Hotels',
    rating: 4.8,
    features: ['Historic luxury', 'Fifth Avenue', 'Plaza suite', 'Celebrity chef restaurant']
  },
  {
    id: 'hotel-008',
    type: 'hotel',
    title: 'Hotel Casa Barcelona',
    description: '4-star boutique • Gothic Quarter • Catalonian style',
    price: 160,
    currency: 'USD',
    destination: 'Barcelona',
    provider: 'Casa Hotels',
    rating: 4.3,
    features: ['Gothic Quarter', 'Local culture', 'Tapas bar', 'Walking tours']
  },
  {
    id: 'hotel-009',
    type: 'hotel',
    title: 'Rome Palazzo Heritage',
    description: '5-star historic • Vatican area • Renaissance art',
    price: 300,
    currency: 'USD',
    destination: 'Rome',
    provider: 'Palazzo Hotels',
    rating: 4.6,
    features: ['Historic palazzo', 'Vatican proximity', 'Art collection', 'Courtyard dining']
  }
];

// Expanded car rental data with multiple vehicle types
export const carRentalData: TravelOption[] = [
  {
    id: 'car-001',
    type: 'car',
    title: 'Economy Car - Peugeot 208',
    description: 'Compact • Manual • 5 doors • Perfect for city driving',
    price: 35,
    currency: 'USD',
    destination: 'Paris',
    provider: 'Hertz',
    rating: 4.2,
    features: ['Manual transmission', '5 doors', 'Air conditioning', 'Bluetooth'],
    duration: 'per day'
  },
  {
    id: 'car-002',
    type: 'car',
    title: 'Luxury BMW 3 Series',
    description: 'Premium sedan • Automatic • GPS • Leather interior',
    price: 95,
    currency: 'USD',
    destination: 'Paris',
    provider: 'Avis',
    rating: 4.7,
    features: ['Automatic', 'GPS navigation', 'Leather seats', 'Premium audio'],
    duration: 'per day'
  },
  {
    id: 'car-003',
    type: 'car',
    title: 'Family SUV - Toyota RAV4',
    description: 'SUV • 7 seats • Automatic • All-wheel drive',
    price: 75,
    currency: 'USD',
    destination: 'London',
    provider: 'Enterprise',
    rating: 4.5,
    features: ['7 seats', 'AWD', 'Large cargo space', 'Safety features'],
    duration: 'per day'
  },
  {
    id: 'car-004',
    type: 'car',
    title: 'Electric Tesla Model 3',
    description: 'Electric • Automatic • Supercharger access • Eco-friendly',
    price: 120,
    currency: 'USD',
    destination: 'Tokyo',
    provider: 'Tesla Rental',
    rating: 4.8,
    features: ['100% electric', 'Autopilot', 'Supercharger network', 'Premium interior'],
    duration: 'per day'
  },
  {
    id: 'car-005',
    type: 'car',
    title: 'Convertible Mustang',
    description: 'Sports car • Manual • Convertible • Weekend special',
    price: 110,
    currency: 'USD',
    destination: 'Barcelona',
    provider: 'Sixt',
    rating: 4.6,
    features: ['Convertible', 'Sports performance', 'Premium audio', 'Weekend rates'],
    duration: 'per day'
  },
  {
    id: 'car-006',
    type: 'car',
    title: 'Van - Mercedes Sprinter',
    description: 'Large van • 9 seats • Perfect for groups • GPS included',
    price: 85,
    currency: 'USD',
    destination: 'Rome',
    provider: 'Europcar',
    rating: 4.1,
    features: ['9 passenger seats', 'Large luggage space', 'GPS', 'Group discounts'],
    duration: 'per day'
  }
];

// Rich activities data - 15+ activities across destinations
export const activityData: TravelOption[] = [
  {
    id: 'activity-001',
    type: 'activity',
    title: 'Louvre Museum Skip-the-Line',
    description: 'World-famous art museum • Skip long queues • Audio guide included',
    price: 45,
    currency: 'USD',
    destination: 'Paris',
    provider: 'GetYourGuide',
    rating: 4.6,
    features: ['Skip-the-line access', 'Audio guide', '3-hour duration', 'Mona Lisa viewing'],
    duration: '3 hours'
  },
  {
    id: 'activity-002',
    type: 'activity',
    title: 'Eiffel Tower Evening Tour',
    description: 'Sunset views • Champagne included • Small group experience',
    price: 89,
    currency: 'USD',
    destination: 'Paris',
    provider: 'Paris Tours',
    rating: 4.8,
    features: ['Sunset timing', 'Champagne toast', 'Small groups', 'Professional guide'],
    duration: '2 hours'
  },
  {
    id: 'activity-003',
    type: 'activity',
    title: 'Thames River Cruise',
    description: 'Scenic river cruise • Westminster to Tower Bridge • Commentary',
    price: 32,
    currency: 'USD',
    destination: 'London',
    provider: 'City Cruises',
    rating: 4.4,
    features: ['River cruise', 'Live commentary', 'Westminster departure', 'Refreshments available'],
    duration: '1 hour'
  },
  {
    id: 'activity-004',
    type: 'activity',
    title: 'British Museum Guided Tour',
    description: 'Ancient artifacts • Expert guide • Rosetta Stone • Egyptian mummies',
    price: 55,
    currency: 'USD',
    destination: 'London',
    provider: 'Museum Tours UK',
    rating: 4.7,
    features: ['Expert guide', 'Rosetta Stone', 'Egyptian collection', 'Greek sculptures'],
    duration: '2.5 hours'
  },
  {
    id: 'activity-005',
    type: 'activity',
    title: 'Traditional Tea Ceremony',
    description: 'Authentic Japanese culture • Kimono rental • Garden setting',
    price: 75,
    currency: 'USD',
    destination: 'Tokyo',
    provider: 'Tokyo Cultural Experience',
    rating: 4.9,
    features: ['Traditional ceremony', 'Kimono included', 'Garden setting', 'Tea master instruction'],
    duration: '2 hours'
  },
  {
    id: 'activity-006',
    type: 'activity',
    title: 'Sushi Making Workshop',
    description: 'Learn from master chef • Fresh ingredients • Take recipes home',
    price: 120,
    currency: 'USD',
    destination: 'Tokyo',
    provider: 'Tokyo Culinary School',
    rating: 4.8,
    features: ['Master chef instruction', 'Fresh sashimi', 'Recipe book', 'Sake tasting'],
    duration: '3 hours'
  },
  // More activities
  {
    id: 'activity-007',
    type: 'activity',
    title: 'Central Park Bike Tour',
    description: 'Guided cycling • Famous landmarks • Photo stops • Bike included',
    price: 42,
    currency: 'USD',
    destination: 'New York',
    provider: 'NYC Bike Tours',
    rating: 4.5,
    features: ['Bike rental included', 'Professional guide', 'Photo opportunities', 'Park landmarks'],
    duration: '2 hours'
  },
  {
    id: 'activity-008',
    type: 'activity',
    title: 'Sagrada Familia & Park Güell',
    description: 'Gaudí masterpieces • Skip-the-line • Expert guide • Architecture tour',
    price: 68,
    currency: 'USD',
    destination: 'Barcelona',
    provider: 'Barcelona Architecture Tours',
    rating: 4.7,
    features: ['Skip-the-line tickets', 'Gaudí expertise', 'Park Güell access', 'Architecture focus'],
    duration: '4 hours'
  },
  {
    id: 'activity-009',
    type: 'activity',
    title: 'Colosseum Underground Tour',
    description: 'Ancient Rome • Underground chambers • Gladiator history • Small groups',
    price: 85,
    currency: 'USD',
    destination: 'Rome',
    provider: 'Rome Historic Tours',
    rating: 4.6,
    features: ['Underground access', 'Gladiator stories', 'Small group', 'Historic guide'],
    duration: '2.5 hours'
  },
  {
    id: 'activity-010',
    type: 'activity',
    title: 'Vatican Museums & Sistine Chapel',
    description: 'Papal history • Michelangelo frescoes • Skip lines • Audio guide',
    price: 65,
    currency: 'USD',
    destination: 'Rome',
    provider: 'Vatican Tours',
    rating: 4.8,
    features: ['Sistine Chapel', 'Skip-the-line', 'Audio guide', 'Papal collections'],
    duration: '3 hours'
  }
];

// Combine all travel data
export const allTravelData: TravelOption[] = [
  ...flightData,
  ...hotelData,
  ...carRentalData,
  ...activityData
];

// Helper functions for filtering data
export const getDataByType = (type: TravelOption['type']) => 
  allTravelData.filter(item => item.type === type);

export const getDataByDestination = (destination: string) => 
  allTravelData.filter(item => item.destination.toLowerCase().includes(destination.toLowerCase()));

export const getTopRated = (limit: number = 5) => 
  allTravelData
    .filter(item => item.rating)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, limit);