
import { useState } from "react";
import "./App.css";

import ShopHeader from "./components/layout/ShopHeader";
import ProductSection from "./components/products/ProductSection";
import ReviewSection from "./components/reviews/ReviewSection";
import OrderInfo from "./components/order/OrderInfo";
import CartSummary from "./components/order/CartSummary";
import CartPanel from "./components/order/CartPanel";
import Footer from "./components/layout/Footer";
import TravelPage from "./components/travel/TravelPage";
import { products } from "./data/products";

function App() {
  const [cart, setCart] = useState([]);

  function toggleCart(product) {
    setCart((currentCart) =>
      currentCart.some((item) => item.id === product.id)
        ? currentCart.filter((item) => item.id !== product.id)
        : [...currentCart, product]
    );
  }

  return (
    <div>
      <TravelPage />

      <ShopHeader cartCount={cart.length} />

      <ProductSection
        products={products}
        cart={cart}
        onToggleCart={toggleCart}
      />

      <CartPanel cart={cart} />

      <ReviewSection />

      <OrderInfo
        itemName="Chocolate Brownies"
        quantity={5}
        price={450}
        delivery={100}
      />

      <CartSummary />
      <Footer />
    </div>
  );
}

export default App;
