
import "./App.css";
import CartSummary from "./components/order/CartSummary";
import ShopHeader from "./components/layout/ShopHeader";
import ProductSection from "./components/products/ProductSection";
import ReviewSection from "./components/reviews/ReviewSection";
import OrderInfo from "./components/order/OrderInfo";
import Footer from "./components/layout/Footer";
import TravelPage from "./components/travel/TravelPage";

function App() {
  return (
    <div>
      <TravelPage />

      <ShopHeader />
      <ProductSection />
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
