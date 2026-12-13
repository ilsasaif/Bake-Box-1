
import { useState, useEffect } from "react";
import "./App.css";

import ShopHeader from "./components/layout/ShopHeader";
import ProductSection from "./components/products/ProductSection";
import CartSummary from "./components/order/CartSummary";
import ReviewSection from "./components/reviews/ReviewSection";
import OrderInfo from "./components/order/OrderInfo";
import Footer from "./components/layout/Footer";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);
  const [search, setSearch] = useState("");

  const [cartIds, setCartIds] = useState(() => {
    const savedCart = localStorage.getItem("bakebox-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    setLoading(true);
    setError("");

    let url = "https://api.gutech.example/products";

    if (search.trim() !== "") {
      url += "?search=" + encodeURIComponent(search);
    }

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Unable to load products.");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [tries, search]);

  useEffect(() => {
    document.title = cartIds.length > 0
      ? `Bake Box (${cartIds.length})`
      : "Bake Box";
  }, [cartIds]);

  useEffect(() => {
    localStorage.setItem("bakebox-cart", JSON.stringify(cartIds));
  }, [cartIds]);

  function toggleCart(product) {
    setCartIds((currentIds) =>
      currentIds.includes(product.id)
        ? currentIds.filter((id) => id !== product.id)
        : [...currentIds, product.id]
    );
  }

  if (loading && products.length === 0 && search.trim() === "") {
    return <h2>Loading the menu...</h2>;
  }

  if (error && products.length === 0) {
    return (
      <section>
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button onClick={() => setTries((old) => old + 1)}>
          Try again
        </button>
      </section>
    );
  }

  return (
    <div>
      <ShopHeader cartCount={cartIds.length} />

      <ProductSection
        products={products}
        cart={products.filter((p) => cartIds.includes(p.id))}
        onToggleCart={toggleCart}
        search={search}
        onSearchChange={setSearch}
        loading={loading}
      />

      <CartSummary products={products} cartIds={cartIds} />

      <ReviewSection />
      <OrderInfo />
      <Footer />
    </div>
  );
}

export default App;
