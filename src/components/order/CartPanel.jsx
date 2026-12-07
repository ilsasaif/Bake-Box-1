
function CartPanel({ cart = [] }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <section id="cart">
      <h2>Your Cart ({cart.length})</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map((item) => (
            <p key={item.id}>
              {item.name} — Rs {item.price}
            </p>
          ))}

          <h3>Total: Rs {total}</h3>
        </>
      )}
    </section>
  );
}

export default CartPanel;
