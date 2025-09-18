
import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Code, Database, Globe, Layers, Settings, Eye, Volume2 } from 'lucide-react';

export default function TechnicalDocumentation() {
  const [location, setLocation] = useLocation();
  const [highContrast, setHighContrast] = useState(false);

  // Text-to-speech function for accessibility
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);
    }
  };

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
            onClick={() => speakText('Technical documentation for Backpack Travel Demo application. This page contains comprehensive information about the technology stack, architecture, and implementation details.')}
            className="flex items-center gap-2"
          >
            <Volume2 className="h-4 w-4" />
            Read Page Summary
          </Button>
        </div>

        {/* Navigation */}
        <Button onClick={() => setLocation('/')} className="mb-6" size="lg">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4 flex items-center">
            <Code className="h-10 w-10 mr-3 text-primary" />
            Technical Documentation
          </h1>
          <p className="text-xl text-muted-foreground">
            Comprehensive documentation for the Backpack Travel Demo application
          </p>
        </div>

        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="frontend">Frontend</TabsTrigger>
            <TabsTrigger value="backend">Backend</TabsTrigger>
            <TabsTrigger value="database">Database</TabsTrigger>
            <TabsTrigger value="api">API</TabsTrigger>
            <TabsTrigger value="deployment">Deployment</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="space-y-6">
              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Globe className="h-5 w-5 mr-2" />
                    Project Overview
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    A responsive travel booking dashboard built with React that demonstrates Skyscanner's Backpack Design System. 
                    The application simulates a comprehensive travel booking platform for flights, hotels, car rentals, and activities.
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Key Features</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Advanced flight search with multi-city support</li>
                        <li>• Comprehensive booking flows for all travel types</li>
                        <li>• Accessibility-first design with screen reader support</li>
                        <li>• High contrast mode for visually impaired users</li>
                        <li>• Text-to-speech functionality</li>
                        <li>• Mobile-responsive design</li>
                        <li>• Color-blind friendly color schemes</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Technology Stack</h4>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">React 18</Badge>
                        <Badge variant="secondary">TypeScript</Badge>
                        <Badge variant="secondary">Vite</Badge>
                        <Badge variant="secondary">Tailwind CSS</Badge>
                        <Badge variant="secondary">Express.js</Badge>
                        <Badge variant="secondary">Drizzle ORM</Badge>
                        <Badge variant="secondary">PostgreSQL</Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle>Architecture Overview</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold">Full-Stack Architecture</h4>
                      <p className="text-sm text-muted-foreground">
                        Modern client-server architecture with clear separation of concerns
                      </p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div className="p-4 bg-secondary/10 rounded-lg">
                        <h5 className="font-medium mb-2">Frontend</h5>
                        <p>React SPA with TypeScript, routing via Wouter, and modern UI components</p>
                      </div>
                      <div className="p-4 bg-secondary/10 rounded-lg">
                        <h5 className="font-medium mb-2">Backend</h5>
                        <p>Express.js server with TypeScript, session management, and API routes</p>
                      </div>
                      <div className="p-4 bg-secondary/10 rounded-lg">
                        <h5 className="font-medium mb-2">Database</h5>
                        <p>PostgreSQL with Drizzle ORM for type-safe database operations</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Frontend Tab */}
          <TabsContent value="frontend">
            <div className="space-y-6">
              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Layers className="h-5 w-5 mr-2" />
                    Frontend Architecture
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold mb-3">Core Technologies</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs">Framework</Badge>
                            <span className="font-medium">React 18</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Latest React with hooks, concurrent features, and TypeScript integration
                          </p>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs">Build Tool</Badge>
                            <span className="font-medium">Vite</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Lightning-fast development server and optimized production builds
                          </p>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs">Routing</Badge>
                            <span className="font-medium">Wouter</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Lightweight client-side routing library
                          </p>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">UI & Styling</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs">UI Library</Badge>
                            <span className="font-medium">Radix UI + shadcn/ui</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Accessible, unstyled UI primitives with pre-built components
                          </p>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs">Styling</Badge>
                            <span className="font-medium">Tailwind CSS</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Utility-first CSS framework with custom design tokens
                          </p>
                        </div>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline" className="text-xs">Icons</Badge>
                            <span className="font-medium">Lucide React</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Consistent, customizable icon library
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle>Component Structure</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <pre className="bg-secondary/10 p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`client/src/
├── components/
│   ├── ui/                    # Radix/shadcn components
│   ├── FlightSearch.tsx       # Advanced search component
│   ├── TravelCard.tsx         # Reusable travel option card
│   ├── TravelDashboard.tsx    # Main dashboard component
│   └── CategoryFilter.tsx     # Filter component
├── pages/
│   ├── Home.tsx              # Landing page
│   ├── FlightBooking.tsx     # Flight details page
│   ├── FlightResults.tsx     # Search results page
│   ├── FlightConfirmation.tsx # Booking confirmation
│   └── ...Payment.tsx        # Payment pages
├── hooks/                    # Custom React hooks
├── lib/                      # Utilities and config
└── App.tsx                   # Main app component`}
                    </pre>
                  </div>
                </CardContent>
              </Card>

              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle>Accessibility Features</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Visual Accessibility</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• High contrast mode toggle</li>
                        <li>• Color-blind friendly color scheme</li>
                        <li>• Large click targets (minimum 44px)</li>
                        <li>• Keyboard navigation support</li>
                        <li>• Focus indicators</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Screen Reader Support</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• ARIA labels and descriptions</li>
                        <li>• Semantic HTML structure</li>
                        <li>• Text-to-speech functionality</li>
                        <li>• Live regions for dynamic content</li>
                        <li>• Proper heading hierarchy</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle>Application Features & Functionality</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3">Complete Booking Flow</h4>
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <h5 className="font-medium mb-2">Flight Booking</h5>
                          <ul className="space-y-1 text-muted-foreground">
                            <li>• Advanced search with multi-city support</li>
                            <li>• Round-trip, one-way, and multi-city options</li>
                            <li>• Passenger management (adults, children, infants)</li>
                            <li>• Travel class selection (Economy to First)</li>
                            <li>• Airport selection with search functionality</li>
                            <li>• Date selection with calendar widget</li>
                            <li>• Results filtering and sorting</li>
                            <li>• Detailed flight information display</li>
                            <li>• Booking confirmation workflow</li>
                            <li>• Payment processing simulation</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-medium mb-2">Travel Services</h5>
                          <ul className="space-y-1 text-muted-foreground">
                            <li>• Hotel booking with amenity details</li>
                            <li>• Car rental with vehicle specifications</li>
                            <li>• Activity booking with tour descriptions</li>
                            <li>• Multi-destination support</li>
                            <li>• Provider comparison features</li>
                            <li>• Rating and review systems</li>
                            <li>• Price comparison tools</li>
                            <li>• Feature highlighting system</li>
                            <li>• Booking confirmation pages</li>
                            <li>• Integrated payment flows</li>
                          </ul>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">User Experience Features</h4>
                      <div className="grid md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <h5 className="font-medium mb-2">Search & Discovery</h5>
                          <ul className="space-y-1 text-muted-foreground">
                            <li>• Intelligent search suggestions</li>
                            <li>• Filter by price, rating, provider</li>
                            <li>• Sort by multiple criteria</li>
                            <li>• Dynamic results updating</li>
                            <li>• Search criteria preservation</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-medium mb-2">Visual Design</h5>
                          <ul className="space-y-1 text-muted-foreground">
                            <li>• Responsive grid layouts</li>
                            <li>• Card-based information display</li>
                            <li>• Consistent iconography</li>
                            <li>• Color-coded categories</li>
                            <li>• Modern UI components</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-medium mb-2">Interactive Elements</h5>
                          <ul className="space-y-1 text-muted-foreground">
                            <li>• Hover effects and animations</li>
                            <li>• Modal dialogs and popovers</li>
                            <li>• Form validation with feedback</li>
                            <li>• Progressive disclosure</li>
                            <li>• Touch-friendly interface</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Backend Tab */}
          <TabsContent value="backend">
            <div className="space-y-6">
              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="h-5 w-5 mr-2" />
                    Backend Architecture
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-3">Server Setup</h4>
                      <pre className="bg-secondary/10 p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`// server/index.ts
import express from 'express';
import session from 'express-session';
import { registerRoutes } from './routes';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { 
    secure: false, // Set to true in production with HTTPS
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

// Routes
registerRoutes(app);

app.listen(PORT, '0.0.0.0', () => {
  console.log(\`Server running on port \${PORT}\`);
});`}
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle>API Structure</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Available Endpoints</h4>
                      <div className="space-y-3">
                        <div className="p-3 bg-secondary/10 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">GET</Badge>
                            <code className="text-sm font-mono">/api/health</code>
                          </div>
                          <p className="text-sm text-muted-foreground">Health check endpoint</p>
                        </div>
                        <div className="p-3 bg-secondary/10 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">GET</Badge>
                            <code className="text-sm font-mono">/api/travel-data</code>
                          </div>
                          <p className="text-sm text-muted-foreground">Retrieve all travel options</p>
                        </div>
                        <div className="p-3 bg-secondary/10 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge variant="outline" className="text-xs">POST</Badge>
                            <code className="text-sm font-mono">/api/bookings</code>
                          </div>
                          <p className="text-sm text-muted-foreground">Create new booking (future implementation)</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Database Tab */}
          <TabsContent value="database">
            <div className="space-y-6">
              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Database className="h-5 w-5 mr-2" />
                    Database Configuration
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Technology Stack</h4>
                        <ul className="space-y-2 text-sm">
                          <li>
                            <Badge variant="outline" className="text-xs mr-2">Database</Badge>
                            PostgreSQL (Neon serverless)
                          </li>
                          <li>
                            <Badge variant="outline" className="text-xs mr-2">ORM</Badge>
                            Drizzle ORM with TypeScript
                          </li>
                          <li>
                            <Badge variant="outline" className="text-xs mr-2">Sessions</Badge>
                            connect-pg-simple
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-2">Schema Structure</h4>
                        <pre className="bg-secondary/10 p-3 rounded text-xs font-mono">
{`// shared/schema.ts
export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  username: varchar('username', 
    { length: 100 }).notNull().unique(),
  password: varchar('password', 
    { length: 255 }).notNull(),
});`}
                        </pre>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle>Data Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Travel Data Structure</h4>
                      <pre className="bg-secondary/10 p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`interface TravelOption {
  id: string;
  type: 'flight' | 'hotel' | 'car' | 'activity';
  title: string;
  description: string;
  price: number;
  currency: string;
  destination: string;
  provider: string;
  rating?: number;
  features: string[];
  duration?: string;
}`}
                      </pre>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Data Categories</h4>
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <ul className="space-y-1">
                            <li>• 25+ flight routes across major cities</li>
                            <li>• 20+ hotels with full amenity details</li>
                            <li>• Multiple car rental options</li>
                            <li>• 15+ activities per destination</li>
                          </ul>
                        </div>
                        <div>
                          <ul className="space-y-1">
                            <li>• Realistic pricing and travel details</li>
                            <li>• Comprehensive feature descriptions</li>
                            <li>• Rating and review systems</li>
                            <li>• Provider information</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* API Tab */}
          <TabsContent value="api">
            <div className="space-y-6">
              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle>API Documentation</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-3">Request/Response Format</h4>
                      <pre className="bg-secondary/10 p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`// GET /api/travel-data
{
  "success": true,
  "data": [
    {
      "id": "flight-001",
      "type": "flight",
      "title": "New York to Paris",
      "description": "Round trip • Air France • 7h 30m direct",
      "price": 450,
      "currency": "USD",
      "destination": "Paris",
      "provider": "Air France",
      "rating": 4.2,
      "features": ["Direct flight", "In-flight entertainment"],
      "duration": "7h 30m"
    }
  ]
}`}
                      </pre>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Error Handling</h4>
                      <pre className="bg-secondary/10 p-4 rounded-lg text-sm font-mono overflow-x-auto">
{`{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request parameters",
    "details": {
      "field": "destination",
      "reason": "Required field missing"
    }
  }
}`}
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Deployment Tab */}
          <TabsContent value="deployment">
            <div className="space-y-6">
              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle>Deployment Configuration</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Replit Deployment</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        The application is configured for seamless deployment on Replit with the following setup:
                      </p>
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <h5 className="font-medium mb-2">Development</h5>
                          <ul className="space-y-1 text-sm">
                            <li>• Hot reloading with Vite</li>
                            <li>• TypeScript compilation</li>
                            <li>• Concurrent client/server development</li>
                            <li>• Port 5000 for server</li>
                          </ul>
                        </div>
                        <div>
                          <h5 className="font-medium mb-2">Production</h5>
                          <ul className="space-y-1 text-sm">
                            <li>• Optimized Vite builds</li>
                            <li>• Static file serving</li>
                            <li>• Environment variable support</li>
                            <li>• Database connection pooling</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Environment Variables</h4>
                      <pre className="bg-secondary/10 p-3 rounded-lg text-sm font-mono">
{`# Required for production
DATABASE_URL=postgresql://...
SESSION_SECRET=your-secret-key
NODE_ENV=production`}
                      </pre>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle>Performance Optimizations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Frontend</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Code splitting with React.lazy</li>
                        <li>• Image optimization and lazy loading</li>
                        <li>• CSS minification and tree shaking</li>
                        <li>• Component memoization</li>
                        <li>• Bundle size optimization</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Backend</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Connection pooling</li>
                        <li>• Query optimization</li>
                        <li>• Compression middleware</li>
                        <li>• Caching strategies</li>
                        <li>• Rate limiting</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className={cardClass}>
                <CardHeader>
                  <CardTitle>Development & Build Process</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-3">Technology Stack Summary</h4>
                      <div className="grid md:grid-cols-4 gap-4 text-sm">
                        <div className="space-y-2">
                          <h5 className="font-medium">Frontend Core</h5>
                          <div className="space-y-1">
                            <Badge variant="outline">React 18</Badge>
                            <Badge variant="outline">TypeScript</Badge>
                            <Badge variant="outline">Vite</Badge>
                            <Badge variant="outline">Wouter</Badge>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h5 className="font-medium">UI & Styling</h5>
                          <div className="space-y-1">
                            <Badge variant="outline">Tailwind CSS</Badge>
                            <Badge variant="outline">Radix UI</Badge>
                            <Badge variant="outline">shadcn/ui</Badge>
                            <Badge variant="outline">Lucide Icons</Badge>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h5 className="font-medium">Backend</h5>
                          <div className="space-y-1">
                            <Badge variant="outline">Node.js</Badge>
                            <Badge variant="outline">Express.js</Badge>
                            <Badge variant="outline">TypeScript</Badge>
                            <Badge variant="outline">tsx</Badge>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h5 className="font-medium">Data & State</h5>
                          <div className="space-y-1">
                            <Badge variant="outline">PostgreSQL</Badge>
                            <Badge variant="outline">Drizzle ORM</Badge>
                            <Badge variant="outline">TanStack Query</Badge>
                            <Badge variant="outline">React Hooks</Badge>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3">Implementation Details</h4>
                      <div className="space-y-3">
                        <div className="p-3 bg-secondary/10 rounded-lg">
                          <h5 className="font-medium mb-2">Flight Search Algorithm</h5>
                          <p className="text-sm text-muted-foreground">
                            Advanced filtering system that maps airport codes to cities, supports multi-city trips, 
                            and provides flexible matching for destinations. Includes passenger validation, 
                            date constraints, and travel class selection.
                          </p>
                        </div>
                        <div className="p-3 bg-secondary/10 rounded-lg">
                          <h5 className="font-medium mb-2">Accessibility Implementation</h5>
                          <p className="text-sm text-muted-foreground">
                            Built-in screen reader support with ARIA labels, keyboard navigation, 
                            high contrast mode, text-to-speech functionality, and color-blind friendly design.
                            Follows WCAG 2.1 AA guidelines for web accessibility.
                          </p>
                        </div>
                        <div className="p-3 bg-secondary/10 rounded-lg">
                          <h5 className="font-medium mb-2">Responsive Design System</h5>
                          <p className="text-sm text-muted-foreground">
                            Mobile-first design approach using Tailwind CSS breakpoints, 
                            flexible grid layouts, touch-friendly interfaces, and optimized 
                            performance across all device sizes.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Footer */}
        <Card className={`mt-8 ${cardClass}`}>
          <CardContent className="text-center py-6">
            <p className="text-sm text-muted-foreground">
              This documentation is automatically generated and maintained as part of the development process.
              <br />
              For questions or contributions, please refer to the project repository.
            </p>
            <div className="mt-4">
              <Badge variant="secondary">Version 1.0</Badge>
              <Badge variant="secondary" className="ml-2">Last Updated: {new Date().toLocaleDateString()}</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
