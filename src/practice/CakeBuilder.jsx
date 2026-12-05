
import { useState } from "react";

// Cake sizes
const sizes = [
  { id: 1, label: "1 pound", price: 1800 },
  { id: 2, label: "2 pounds", price: 3400 }
];

// Cake flavours
const flavours = ["Chocolate", "Vanilla", "Red velvet"];

function CakeBuilder() {
  const [sizeId, setSizeId] = useState(1);
  const [flavour, setFlavour] = useState("Chocolate");
  const [withMessage, setWithMessage] = useState(false);
  const [withCandles, setWithCandles] = useState(false);

  // Find selected cake size
  let sizePrice = 0;
  let sizeLabel = "";

  for (const size of sizes) {
    if (size.id === sizeId) {
      sizePrice = size.price;
      sizeLabel = size.label;
    }
  }

  // Calculate total price
  let total = sizePrice;

  if (withMessage) {
    total = total + 150;
  }

  if (withCandles) {
    total = total + 100;
  }

  return (
    <div>
      <h2>Build Your Cake</h2>

      <h3>Choose Size</h3>

      {sizes.map((s) => (
        <button
          key={s.id}
          className={sizeId === s.id ? "chip on" : "chip"}
          onClick={() => setSizeId(s.id)}
        >
          {s.label} - Rs {s.price}
        </button>
      ))}

      <h3>Choose Flavour</h3>

      {flavours.map((f) => (
        <button
          key={f}
          className={flavour === f ? "chip on" : "chip"}
          onClick={() => setFlavour(f)}
        >
          {f}
        </button>
      ))}

      <h3>Extras</h3>

      <button onClick={() => setWithMessage(!withMessage)}>
        {withMessage
          ? "✓ Message on cake (+Rs 150)"
          : "Message on cake (+Rs 150)"}
      </button>

      <button onClick={() => setWithCandles(!withCandles)}>
        {withCandles
          ? "✓ Candles (+Rs 100)"
          : "Candles (+Rs 100)"}
      </button>

      <h3>Total: Rs {total}</h3>

      <p>
        {flavour} cake, {sizeLabel}.
      </p>
    </div>
  );
}

export default CakeBuilder;
