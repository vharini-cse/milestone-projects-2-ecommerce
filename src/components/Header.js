import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";

function Header() {
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();
  const { cartCount } = useCart();

  function handleSearch(event) {
    event.preventDefault();

    const search = searchText.trim();

    if (search) {
      navigate(`/shop?search=${encodeURIComponent(search)}`);
    } else {
      navigate("/shop");
    }
  }

  return (
    <header className="site-header">
      <nav className="nav-container" aria-label="Main navigation">
        <Link className="brand" to="/" aria-label="Nexora home">
          NEXORA<span>.</span>
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/shop#categories">Categories</Link>
          <Link to="/#about">About</Link>
          <Link to="/#contact">Contact</Link>
        </div>

        <div className="header-actions">
          <form className="search-box" onSubmit={handleSearch} role="search">
            <span aria-hidden="true">⌕</span>
            <input
              type="search"
              placeholder="Search electronics"
              aria-label="Search products"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
          </form>

          <button
            className="icon-button"
            type="button"
            aria-label="Wishlist"
            title="Wishlist"
          >
            ♡
          </button>

          <Link
            className="icon-button"
            to="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            title="Shopping cart"
          >
            Bag
            <span className="cart-count">{cartCount}</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;