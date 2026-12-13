
import ProductCard from "./ProductCard";

function ProductSection({
  products = [],
  cart = [],
  onToggleCart = () => {},
  search = "",
  onSearchChange = () => {},
  loading = false,
}) {
  return (
    <section id="shop">
      <h2>Fresh from the oven</h2>

      <input
        type="search"
        placeholder="Search products..."
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        aria-label="Search products"
      />

      {loading && search.trim() !== "" && (
        <p>Searching...</p>
      )}

      {!loading && products.length === 0 ? (
        <p>No products match</p>
      ) : (
        <div className="products-grid">
          {products.map((product) => (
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
