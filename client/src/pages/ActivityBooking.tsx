
import { useState } from 'react';
import { useLocation, useRoute } from 'wouter';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Clock, Star, Accessibility, Volume2, Eye, Users } from 'lucide-react';
import { activityData } from '@shared/travel-data';

export default function ActivityBooking() {
  const [location, setLocation] = useLocation();
  const [match, params] = useRoute('/activity/:id');
  const [speakDescription, setSpeakDescription] = useState(false);
  const [highContrast, setHighContrast] = useState(false);
  
  const activityId = params?.id;
  const activity = activityData.find(a => a.id === activityId);

  if (!activity) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-2xl mx-auto">
          <Button onClick={() => setLocation('/')} className="mb-4">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="text-center">Activity not found</div>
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
    console.log('Proceeding to payment for activity:', activity);
    speakText(`Proceeding to payment for activity ${activity.title} in ${activity.destination}. Price: $${activity.price}`);
    setLocation(`/activity/${activity.id}/payment`);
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
              onClick={() => speakText(activity.description + '. Duration: ' + activity.duration + '. Price: $' + activity.price)}
              className="flex items-center gap-2"
            >
              <Volume2 className="h-4 w-4" />
              Read Activity Details
            </Button>
          </div>
        </div>

        {/* Navigation */}
        <Button onClick={() => setLocation('/')} className="mb-6" size="lg">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Activity Details */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center text-2xl">
                <MapPin className="h-6 w-6 mr-2" />
                {activity.title}
              </CardTitle>
              <Badge variant="secondary" className="text-lg px-3 py-1">
                ${activity.price}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-lg text-muted-foreground" role="region" aria-label="Activity description">
              {activity.description}
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Activity Information</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>Duration: {activity.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4" />
                    <span>Rating: {activity.rating}/5</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    <span>Provider: {activity.provider}</span>
                  </div>
                  <div>
                    <strong>Location:</strong> {activity.destination}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-semibold">What's Included</h3>
                <div className="grid gap-2">
                  {activity.features?.map((feature, index) => (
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
                Accessibility & Special Needs Support
              </h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div>
                  <h4 className="font-medium mb-2">Physical Accessibility</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Wheelchair accessible routes</li>
                    <li>• Modified pace options</li>
                    <li>• Rest areas available</li>
                    <li>• Accessible transportation</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Sensory Support</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Audio descriptions</li>
                    <li>• Large print materials</li>
                    <li>• Sign language interpreters</li>
                    <li>• Tactile experiences</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Cognitive Support</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Simplified instructions</li>
                    <li>• Extra time allowances</li>
                    <li>• Small group options</li>
                    <li>• Companion assistance</li>
                  </ul>
                </div>
              </div>
              <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <p className="text-sm">
                  <strong>Special Needs Assistance:</strong> Please contact us 48 hours in advance to arrange 
                  any specific accommodations. Our team is trained to ensure all guests have an enjoyable 
                  and accessible experience.
                </p>
              </div>
            </div>

            {/* Booking Button */}
            <div className="flex justify-center pt-6">
              <Button
                onClick={handleBooking}
                size="lg"
                className="text-lg px-8 py-6"
                aria-label={`Book activity ${activity.title} in ${activity.destination} for $${activity.price}`}
              >
                Proceed to Payment - ${activity.price}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
