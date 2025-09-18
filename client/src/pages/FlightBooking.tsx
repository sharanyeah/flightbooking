
import { useState } from 'react';
import { useLocation, useRoute } from 'wouter';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plane, Clock, Star, Accessibility, Volume2, Eye } from 'lucide-react';
import { flightData } from '@shared/travel-data';

export default function FlightBooking() {
  const [location, setLocation] = useLocation();
  const [match, params] = useRoute('/flight/:id');
  const [speakDescription, setSpeakDescription] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  
  const flightId = params?.id;
  const flight = flightData.find(f => f.id === flightId);

  if (!flight) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-2xl mx-auto">
          <Button onClick={() => setLocation('/')} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="text-center">Flight not found</div>
        </div>
      </div>
    );
  }

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleBooking = () => {
    console.log('Confirming flight selection:', flight);
    speakText(`Confirming flight selection to ${flight.destination}. Price: $${flight.price}`);
    setLocation(`/flight/${flight.id}/confirm`);
  };

  return (
    <div className={`min-h-screen ${highContrast ? 'bg-white text-black' : 'bg-background'} p-4`}>
      <div className="max-w-4xl mx-auto">
        {/* Accessibility Controls */}
        <div className="mb-6 p-4 border rounded-lg bg-card">
          <h2 className="text-lg font-semibold mb-3 flex items-center">
            <Accessibility className="h-5 w-5 mr-2" />
            Accessibility Features
          </h2>
          <div className="flex gap-4 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const newState = !speakDescription;
                setSpeakDescription(newState);
                speakText(newState ? 'Audio description enabled' : 'Audio description disabled');
              }}
              className="flex items-center gap-2"
            >
              <Volume2 className="h-4 w-4" />
              {speakDescription ? 'Disable' : 'Enable'} Audio Description
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const newState = !highContrast;
                setHighContrast(newState);
                speakText(newState ? 'High contrast mode enabled' : 'Normal contrast mode enabled');
              }}
              className="flex items-center gap-2"
            >
              <Eye className="h-4 w-4" />
              {highContrast ? 'Normal' : 'High'} Contrast
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => speakText(flight.description + '. Price: $' + flight.price)}
              className="flex items-center gap-2"
            >
              <Volume2 className="h-4 w-4" />
              Read Flight Details
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <Button onClick={() => setLocation('/')} className="mb-6" size="lg">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Flight Details */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center text-2xl">
                <Plane className="h-6 w-6 mr-2" />
                {flight.title}
              </CardTitle>
              <Badge variant="secondary" className="text-lg px-3 py-1">
                ${flight.price}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-lg text-muted-foreground" role="region" aria-label="Flight description">
              {flight.description}
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Flight Information</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>Duration: {flight.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    <span>Rating: {flight.rating}/5</span>
                  </div>
                  <div>
                    <strong>Airline:</strong> {flight.provider}
                  </div>
                  <div>
                    <strong>Destination:</strong> {flight.destination}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Included Features</h3>
                <div className="grid gap-2">
                  {flight.features?.map((feature, index) => (
                    <Badge key={index} variant="outline" className="justify-start">
                      {feature}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            {/* Special Needs Section */}
            <div className="border-t pt-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Accessibility className="h-5 w-5 mr-2" />
                Special Assistance Available
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2">Mobility Assistance</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Wheelchair assistance</li>
                    <li>• Priority boarding</li>
                    <li>• Aisle chair service</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Visual & Hearing Support</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Audio announcements</li>
                    <li>• Braille safety cards</li>
                    <li>• Sign language support</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Booking Button */}
            <div className="flex justify-center pt-6">
              <Button
                onClick={handleBooking}
                size="lg"
                className="text-lg px-8 py-6"
                aria-label={`Confirm flight selection to ${flight.destination} for $${flight.price}`}
              >
                Confirm Flight Selection - ${flight.price}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
