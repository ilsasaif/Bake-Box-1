
import { destinations } from "../../data/destinations";
import DestinationCard from "./DestinationCard";

function TravelPage() {
  const totalDestinations = destinations.length;

  return (
    <main className="travel-page">
      <header className="travel-hero">
        <p className="travel-eyebrow">
          YOUR PERSONAL TRAVEL JOURNAL
        </p>

        <h1>
          Dream Travel
          <br />
          Bucket List
        </h1>

        <p className="travel-tagline">
          Collect moments, explore places, and turn your
          dream destinations into reality.
        </p>

        <div className="travel-count">
          <span>{totalDestinations}</span>
          <span>Dream Destinations</span>
        </div>
      </header>

      {destinations.length === 0 ? (
        <p className="travel-empty">
          Your next adventure is waiting to be added.
        </p>
      ) : (
        <section className="destination-list">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
            />
          ))}
        </section>
      )}
    </main>
  );
}

export default TravelPage;
