import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Clock, Users } from "lucide-react";
import type { TravelOption } from "@shared/travel-data";
import { useLocation } from "wouter";

interface TravelCardProps {
  option: TravelOption;
  onClick: () => void;
}

export default function TravelCard({ option, onClick }: TravelCardProps) {
  const [location, setLocation] = useLocation();

  const handleCardClick = () => {
    setLocation(`/${option.type}/${option.id}`);
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'flight': return '✈️';
      case 'hotel': return '🏨';
      case 'car': return '🚗';
      case 'activity': return '🎡';
      default: return '📍';
    }
  };

  const getButtonText = (type: string) => {
    switch (type) {
      case 'flight': return 'Book Flight';
      case 'hotel': return 'Reserve Hotel';
      case 'car': return 'Rent Car';
      case 'activity': return 'Add Activity';
      default: return 'Book Now';
    }
  };

  return (
    <Card className="hover-elevate transition-all duration-200 bg-card border-card-border" data-testid={`card-${option.type}-${option.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl" role="img" aria-label={option.type}>
              {getTypeIcon(option.type)}
            </span>
            <Badge variant="secondary" className="text-xs" data-testid={`badge-type-${option.type}`}>
              {option.type.charAt(0).toUpperCase() + option.type.slice(1)}
            </Badge>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-primary" data-testid={`text-price-${option.id}`}>
              {option.currency === 'USD' ? '$' : option.currency}{option.price}
            </div>
            {option.duration && (
              <div className="text-sm text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {option.duration}
              </div>
            )}
          </div>
        </div>

        <h3 className="font-semibold text-lg text-card-foreground line-clamp-2" data-testid={`text-title-${option.id}`}>
          {option.title}
        </h3>

        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="w-4 h-4" />
          <span data-testid={`text-destination-${option.id}`}>{option.destination}</span>
          {option.rating && (
            <>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span data-testid={`text-rating-${option.id}`}>{option.rating}</span>
              </div>
            </>
          )}
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2" data-testid={`text-description-${option.id}`}>
          {option.description}
        </p>

        <div className="flex flex-wrap gap-1 mb-4">
          {option.features.slice(0, 3).map((feature, index) => (
            <Badge key={index} variant="outline" className="text-xs" data-testid={`badge-feature-${index}`}>
              {feature}
            </Badge>
          ))}
          {option.features.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{option.features.length - 3} more
            </Badge>
          )}
        </div>

        <div className="flex items-center justify-between">
          <div className="text-xs text-muted-foreground" data-testid={`text-provider-${option.id}`}>
            by {option.provider}
          </div>
          <Button 
            onClick={handleCardClick}
            className="ml-auto"
            data-testid={`button-book-${option.id}`}
          >
            {getButtonText(option.type)}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}