
import { useState } from 'react';
import { useLocation, useRoute } from 'wouter';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Plane, Check, Calendar, Clock, Users, MapPin, Accessibility, Volume2, Eye } from 'lucide-react';
import { flightData } from '@shared/travel-data';

export default function FlightConfirmation() {
  const [location, setLocation] = useLocation();
  const [match, params] = useRoute('/flight/:id/confirm');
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

  const handleProceedToPayment = () => {
    speakText(`Proceeding to payment for flight confirmation. Total amount: $${flight.price}`);
    setLocation(`/flight/${flight.id}/payment`);
  };

  // Apply high contrast styles
  const containerClass = highContrast 
    ? 'min-h-screen bg-white text-black p-4' 
    : 'min-h-screen bg-background p-4';

  return (
    <div className={containerClass}>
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
              onClick={() => speakText(`Flight confirmation for ${flight.title}. Destination: ${flight.destination}. Price: $${flight.price}. Provider: ${flight.provider}`)}
              className="flex items-center gap-2"
            >
              <Volume2 className="h-4 w-4" />
              Read Confirmation Details
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <Button onClick={() => setLocation(`/flight/${flight.id}`)} className="mb-6" size="lg">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Flight Details
        </Button>

        {/* Confirmation Header */}
        <div className="text-center mb-8">
          <div className={`mx-auto w-16 h-16 ${highContrast ? 'bg-green-600' : 'bg-green-100'} rounded-full flex items-center justify-center mb-4`}>
            <Check className={`h-8 w-8 ${highContrast ? 'text-white' : 'text-green-600'}`} />
          </div>
          <h1 className="text-3xl font-bold mb-2">Flight Confirmed</h1>
          <p className="text-muted-foreground text-lg">
            Your flight selection has been confirmed. Review details below and proceed to payment.
          </p>
        </div>

        {/* Flight Confirmation Details */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center text-2xl">
              <Plane className="h-6 w-6 mr-2" />
              Booking Confirmation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold mb-2">{flight.title}</h3>
                  <p className="text-muted-foreground mb-4">{flight.description}</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span><strong>Destination:</strong> {flight.destination}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span><strong>Duration:</strong> {flight.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Plane className="h-4 w-4 text-muted-foreground" />
                    <span><strong>Airline:</strong> {flight.provider}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-muted-foreground" />
                    <span><strong>Rating:</strong> {flight.rating}/5</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className={`p-4 rounded-lg ${highContrast ? 'bg-gray-100 border-2 border-black' : 'bg-secondary/50'}`}>
                  <h3 className="font-semibold mb-2">Price Summary</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Base Fare</span>
                      <span>${flight.price}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Taxes & Fees</span>
                      <span>Included</span>
                    </div>
                    <hr className="my-2" />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total Amount</span>
                      <span>${flight.price}</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium">Included Features</h4>
                  <div className="grid gap-2">
                    {flight.features?.map((feature, index) => (
                      <Badge key={index} variant="outline" className="justify-start">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Special Assistance Section */}
            <div className="border-t pt-6">
              <h3 className="text-xl font-semibold mb-4 flex items-center">
                <Accessibility className="h-5 w-5 mr-2" />
                Special Assistance Available
              </h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2">Mobility Support</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Wheelchair assistance</li>
                    <li>• Priority boarding</li>
                    <li>• Accessible seating</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Visual & Hearing</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Audio announcements</li>
                    <li>• Braille safety information</li>
                    <li>• Sign language support</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Special Needs</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Medical equipment</li>
                    <li>• Dietary requirements</li>
                    <li>• Service animals</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Important Information */}
            <div className={`p-4 rounded-lg ${highContrast ? 'bg-yellow-100 border-2 border-yellow-600' : 'bg-yellow-50 border border-yellow-200'}`}>
              <h4 className="font-semibold mb-2 text-yellow-800">Important Information</h4>
              <ul className="text-sm text-yellow-700 space-y-1">
                <li>• Please arrive at the airport 2 hours before domestic flights, 3 hours for international</li>
                <li>• Check passport validity and visa requirements for your destination</li>
                <li>• Review baggage allowance and restrictions</li>
                <li>• Special assistance can be requested during the payment process</li>
              </ul>
            </div>

            {/* Proceed to Payment Button */}
            <div className="flex justify-center pt-6">
              <Button
                onClick={handleProceedToPayment}
                size="lg"
                className="text-lg px-8 py-6"
                aria-label={`Proceed to payment for flight to ${flight.destination} costing $${flight.price}`}
              >
                Proceed to Payment - ${flight.price}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
