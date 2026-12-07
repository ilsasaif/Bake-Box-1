
import { useState } from "react";
import ProductCard from "./ProductCard";

function ProductSection({ products = [], cart = [], onToggleCart }) {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <section id="shop">
      <h2>Fresh from the oven</h2>

      <input
        type="search"
        placeholder="Search products..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        aria-label="Search products"
      />

      <p>
        Showing {filteredProducts.length} of {products.length} products
      </p>

      {filteredProducts.length === 0 ? (
        <p>No products match</p>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              inStock={product.inStock}
              left={product.left}
              description={product.description}
              isInCart={cart.some((item) => item.id === product.id)}
              onToggleCart={() => onToggleCart(product)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductSection;
