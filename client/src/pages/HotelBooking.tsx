
import { useState } from 'react';
import { useLocation, useRoute } from 'wouter';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Hotel, Star, Accessibility, Volume2, Eye, Bed, Wifi } from 'lucide-react';
import { hotelData } from '@shared/travel-data';

export default function HotelBooking() {
  const [location, setLocation] = useLocation();
  const [match, params] = useRoute('/hotel/:id');
  const [speakDescription, setSpeakDescription] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  
  const hotelId = params?.id;
  const hotel = hotelData.find(h => h.id === hotelId);

  if (!hotel) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-2xl mx-auto">
          <Button onClick={() => setLocation('/')} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="text-center">Hotel not found</div>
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
    console.log('Proceeding to payment for hotel:', hotel);
    speakText(`Proceeding to payment for hotel ${hotel.title} in ${hotel.destination}. Price: $${hotel.price} per night`);
    setLocation(`/hotel/${hotel.id}/payment`);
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
              onClick={() => setSpeakDescription(!speakDescription)}
              className="flex items-center gap-2"
            >
              <Volume2 className="h-4 w-4" />
              {speakDescription ? 'Disable' : 'Enable'} Audio Description
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setHighContrast(!highContrast)}
              className="flex items-center gap-2"
            >
              <Eye className="h-4 w-4" />
              {highContrast ? 'Normal' : 'High'} Contrast
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => speakText(hotel.description + '. Price: $' + hotel.price + ' per night')}
              className="flex items-center gap-2"
            >
              <Volume2 className="h-4 w-4" />
              Read Hotel Details
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <Button onClick={() => setLocation('/')} className="mb-6" size="lg">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Hotel Details */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center text-2xl">
                <Hotel className="h-6 w-6 mr-2" />
                {hotel.title}
              </CardTitle>
              <Badge variant="secondary" className="text-lg px-3 py-1">
                ${hotel.price}/night
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-lg text-muted-foreground" role="region" aria-label="Hotel description">
              {hotel.description}
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Hotel Information</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    <span>Rating: {hotel.rating}/5</span>
                  </div>
                  <div>
                    <strong>Hotel Group:</strong> {hotel.provider}
                  </div>
                  <div>
                    <strong>Location:</strong> {hotel.destination}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Hotel Features</h3>
                <div className="grid gap-2">
                  {hotel.features?.map((feature, index) => (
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
                Accessibility Features
              </h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2 flex items-center">
                    <Bed className="h-4 w-4 mr-1" />
                    Room Accommodations
                  </h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• ADA compliant rooms</li>
                    <li>• Roll-in showers</li>
                    <li>• Lowered countertops</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Visual & Hearing Support</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• TTY phones available</li>
                    <li>• Visual fire alarms</li>
                    <li>• Braille room numbers</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2 flex items-center">
                    <Wifi className="h-4 w-4 mr-1" />
                    Digital Services
                  </h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Screen reader compatible</li>
                    <li>• Voice-controlled room tech</li>
                    <li>• Mobile accessibility app</li>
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
                aria-label={`Reserve hotel ${hotel.title} in ${hotel.destination} for $${hotel.price} per night`}
              >
                Proceed to Payment - ${hotel.price}/night
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
