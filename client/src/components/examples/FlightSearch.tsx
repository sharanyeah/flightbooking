import FlightSearch from '../FlightSearch';

export default function FlightSearchExample() {
  const handleSearch = (searchData: any) => {
    console.log('Flight search data:', searchData);
    alert(`Searching flights from ${searchData.from} to ${searchData.to}\nDeparture: ${searchData.departureDate}\nPassengers: ${searchData.passengers.adults + searchData.passengers.children + searchData.passengers.infants}\nClass: ${searchData.travelClass}`);
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      <FlightSearch onSearch={handleSearch} isLoading={false} />
    </div>
  );
}