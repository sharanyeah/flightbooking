import TravelCard from '../TravelCard';
import { flightData } from '@shared/travel-data';

export default function TravelCardExample() {
  const sampleFlight = flightData[0]; // Use the New York to Paris flight
  
  const handleClick = () => {
    console.log('Flight booking clicked:', sampleFlight.title);
    alert(`${sampleFlight.title} booking initiated! Price: $${sampleFlight.price}`);
  };

  return (
    <div className="max-w-sm">
      <TravelCard option={sampleFlight} onClick={handleClick} />
    </div>
  );
}