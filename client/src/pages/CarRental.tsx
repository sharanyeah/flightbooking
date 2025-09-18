
import { useState } from 'react';
import { useLocation, useRoute } from 'wouter';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Car, Star, Accessibility, Volume2, Eye, Fuel, Users } from 'lucide-react';
import { carRentalData } from '@shared/travel-data';

export default function CarRental() {
  const [location, setLocation] = useLocation();
  const [match, params] = useRoute('/car/:id');
  const [speakDescription, setSpeakDescription] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  
  const carId = params?.id;
  const car = carRentalData.find(c => c.id === carId);

  if (!car) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-2xl mx-auto">
          <Button onClick={() => setLocation('/')} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="text-center">Car not found</div>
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
    console.log('Proceeding to payment for car rental:', car);
    speakText(`Proceeding to payment for car rental ${car.title} in ${car.destination}. Price: $${car.price} per day`);
    setLocation(`/car/${car.id}/payment`);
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
              onClick={() => speakText(car.description + '. Price: $' + car.price + ' per day')}
              className="flex items-center gap-2"
            >
              <Volume2 className="h-4 w-4" />
              Read Car Details
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <Button onClick={() => setLocation('/')} className="mb-6" size="lg">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Car Details */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center text-2xl">
                <Car className="h-6 w-6 mr-2" />
                {car.title}
              </CardTitle>
              <Badge variant="secondary" className="text-lg px-3 py-1">
                ${car.price}/day
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-lg text-muted-foreground" role="region" aria-label="Car description">
              {car.description}
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Vehicle Information</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    <span>Rating: {car.rating}/5</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span>Rental Company: {car.provider}</span>
                  </div>
                  <div>
                    <strong>Location:</strong> {car.destination}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Vehicle Features</h3>
                <div className="grid gap-2">
                  {car.features?.map((feature, index) => (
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
                Adaptive Vehicle Options & Support
              </h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2">Mobility Adaptations</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Hand controls available</li>
                    <li>• Wheelchair accessible vans</li>
                    <li>• Swivel seats</li>
                    <li>• Left foot accelerator</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Visual & Hearing Aids</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• GPS with voice guidance</li>
                    <li>• Visual parking sensors</li>
                    <li>• Vibrating alerts</li>
                    <li>• Large display screens</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2 flex items-center">
                    <Fuel className="h-4 w-4 mr-1" />
                    Additional Services
                  </h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Delivery to location</li>
                    <li>• Equipment installation</li>
                    <li>• Driver orientation</li>
                    <li>• 24/7 support hotline</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                <p className="text-sm">
                  <strong>Adaptive Equipment:</strong> We offer a range of adaptive driving equipment at no 
                  extra charge. Please specify your needs when booking, and we'll ensure your vehicle is 
                  properly equipped and ready upon arrival.
                </p>
              </div>
            </div>

            {/* Booking Button */}
            <div className="flex justify-center pt-6">
              <Button
                onClick={handleBooking}
                size="lg"
                className="text-lg px-8 py-6"
                aria-label={`Rent car ${car.title} in ${car.destination} for $${car.price} per day`}
              >
                Proceed to Payment - ${car.price}/day
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
