
import { useState } from "react";

function ProductCard({
  id,
  name,
  price,
  inStock,
  left,
  description,
  isInCart = false,
  onToggleCart = () => {},
}) {
  const [qty, setQty] = useState(1);
  const [soldOut, setSoldOut] = useState(!inStock);
  const [showDetails, setShowDetails] = useState(false);
  const [liked, setLiked] = useState(false);

  const total = price * qty;

  return (
    <div className="product-card">
      <h3>{name}</h3>
      <p>Rs {price}</p>
      <p>{description}</p>

      {soldOut ? (
        <p className="sold-out">Sold Out</p>
      ) : (
        <>
          {left > 0 && left < 5 && (
            <p className="low-stock">Only {left} left!</p>
          )}

          <div>
            <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
            <span> {qty} </span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>

          <p>Line Total: Rs {total}</p>
        </>
      )}

      <button onClick={() => setSoldOut(!soldOut)}>
        {soldOut ? "Back in stock" : "Mark as sold out"}
      </button>

      <button onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide Details" : "Show Details"}
      </button>

      {showDetails && <p>{description}</p>}

      <button onClick={() => setLiked(!liked)}>
        {liked ? "❤️ Liked" : "♡ Like"}
      </button>

      <button onClick={onToggleCart} disabled={soldOut && !isInCart}>
        {isInCart ? "Remove from Cart" : "Add to Cart"}
      </button>
    </div>
  );
}

export default ProductCard;
