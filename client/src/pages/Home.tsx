import Header from "@/components/Header";
import TravelDashboard from "@/components/TravelDashboard";

export default function Home() {
  return (
    <div className="min-h-screen bg-background" data-testid="page-home">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <TravelDashboard />
      </main>
    </div>
  );
}