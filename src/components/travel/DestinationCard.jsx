
function DestinationCard({ destination }) {
  return (
    <div className="destination-card">
      <div className="destination-image">
        <img
          src={destination.image}
          alt={destination.name}
        />

        <span className="destination-status">
          {destination.visited
            ? "Visited"
            : "Dream Destination"}
        </span>
      </div>

      <div className="destination-info">
        <p className="destination-country">
          {destination.country}
        </p>

        <h2>{destination.name}</h2>

        <p className="destination-description">
          {destination.description}
        </p>
      </div>
    </div>
  );
}

export default DestinationCard;
