
import Logo from "./Logo";
import NavLinks from "./NavLinks";

function ShopHeader({ cartCount = 0 }) {
  return (
    <header>
      <Logo />
      <NavLinks />
      <a
      href="#cart"
      style={{ color: "black", textDecoration: "none" }}
    >
      Cart ({cartCount})
</a>
    </header>
  );
}

export default ShopHeader;
