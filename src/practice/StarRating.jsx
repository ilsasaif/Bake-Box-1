
import { useState } from "react";

function StarRating() {
  const [rating, setRating] = useState(0);

  const stars = [1, 2, 3, 4, 5];

  return (
    <div>
      <h2>Star Rating</h2>

      {stars.map((n) => (
        <button
          key={n}
          onClick={() => setRating(n)}
        >
          {n <= rating ? "★" : "☆"}
        </button>
      ))}

      {rating > 0 ? (
        <p>You selected {rating} out of 5 stars!</p>
      ) : (
        <p>Please select a rating.</p>
      )}

      <button onClick={() => setRating(0)}>
        Clear Rating
      </button>
    </div>
  );
}

export default StarRating;
