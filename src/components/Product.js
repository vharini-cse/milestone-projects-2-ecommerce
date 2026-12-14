import { useEffect, useState } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import ProductCard from "./ProductCard";

const products = [
  {
    id: 1,
    name: "Studio Wireless Headphones",
    category: "Audio",
    price: 129.99,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85",
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Everyday Smartwatch",
    category: "Wearables",
    price: 89.99,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=85",
    badge: "Popular",
  },
  {
    id: 3,
    name: "Ultralight Laptop",
    category: "Computers",
    price: 899.99,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=700&q=85",
    badge: "New",
  },
  {
    id: 4,
    name: "Pocket Bluetooth Speaker",
    category: "Audio",
    price: 59.99,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 5,
    name: "Performance Smartphone",
    category: "Phones",
    price: 699.99,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=85",
    badge: "Featured",
  },
  {
    id: 6,
    name: "Noise-Cancelling Earbuds",
    category: "Audio",
    price: 79.99,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 7,
    name: "Everyday Tablet",
    category: "Computers",
    price: 349.99,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 8,
    name: "Classic Fitness Watch",
    category: "Wearables",
    price: 119.99,
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=700&q=85",
  },
];

const categories = ["All products", "Audio", "Computers", "Phones", "Wearables"];

function Product() {
  const [activeCategory, setActiveCategory] = useState("All products");
  const [sortBy, setSortBy] = useState("featured");
  const [searchParams] = useSearchParams();
  const location = useLocation();

  const searchTerm = (searchParams.get("search") || "").trim().toLowerCase();

  useEffect(() => {
    if (!location.hash) return;

    const sectionId = location.hash.slice(1);
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  }, [location.hash]);

  const visibleProducts = products
    .filter((product) => {
      const matchesCategory =
        activeCategory === "All products" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm);

      return matchesCategory && matchesSearch;
    })
    .sort((first, second) => {
      if (sortBy === "price-low") return first.price - second.price;
      if (sortBy === "price-high") return second.price - first.price;
      if (sortBy === "name") return first.name.localeCompare(second.name);
      return first.id - second.id;
    });

  return (
    <>
      <div className="page-container">
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="hero-eyebrow">Technology for everyday life</p>
            <h1>
              A smarter way
              <br />
              to <span>power your day.</span>
            </h1>
            <p className="hero-description">
              Discover carefully selected electronics designed to work
              beautifully, wherever life takes you.
            </p>
            <a className="button button-primary" href="#shop">
              Explore products
            </a>
          </div>

          <div className="hero-visual">
            <img
              src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=85"
              alt="Laptop on a desk"
            />
          </div>
        </section>

        <section className="page-section" id="categories">
          <div className="section-heading">
            <div>
              <h2>Shop by category</h2>
              <p>Find the right tech for the way you live.</p>
            </div>
          </div>

          <div className="category-grid">
            <button
              className="category-card"
              onClick={() => setActiveCategory("Audio")}
            >
              <span className="category-icon" aria-hidden="true">
                ♫
              </span>
              <span>
                <h3>Audio</h3>
                <p>Listen your way</p>
              </span>
            </button>

            <button
              className="category-card"
              onClick={() => setActiveCategory("Computers")}
            >
              <span className="category-icon" aria-hidden="true">
                ▣
              </span>
              <span>
                <h3>Computers</h3>
                <p>Work and create</p>
              </span>
            </button>

            <button
              className="category-card"
              onClick={() => setActiveCategory("Phones")}
            >
              <span className="category-icon" aria-hidden="true">
                ▯
              </span>
              <span>
                <h3>Phones</h3>
                <p>Stay connected</p>
              </span>
            </button>

            <button
              className="category-card"
              onClick={() => setActiveCategory("Wearables")}
            >
              <span className="category-icon" aria-hidden="true">
                ◷
              </span>
              <span>
                <h3>Wearables</h3>
                <p>Tech on the move</p>
              </span>
            </button>
          </div>
        </section>

        <section className="page-section" id="shop">
          <div className="section-heading">
            <div>
              <h2>Explore our products</h2>
              <p>
                {searchTerm
                  ? `Showing results for “${searchParams.get("search")}”`
                  : "Reliable everyday technology, thoughtfully selected."}
              </p>
            </div>
          </div>

          <div className="product-toolbar">
            <div className="category-filters" aria-label="Filter by category">
              {categories.map((category) => (
                <button
                  className={`filter-button ${
                    activeCategory === category ? "active" : ""
                  }`}
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>

            <select
              className="sort-select"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>

          {visibleProducts.length > 0 ? (
            <div className="product-grid">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>No products found</h2>
              <p>Try another search or choose a different category.</p>
              <button
                className="button button-secondary"
                onClick={() => {
                  setActiveCategory("All products");
                  window.location.href = "/shop";
                }}
                type="button"
              >
                Show all products
              </button>
            </div>
          )}
        </section>

        <section className="page-section" id="about">
          <div className="section-heading">
            <div>
              <h2>Tech, chosen with care</h2>
              <p>
                Nexora brings useful, dependable electronics together in one
                easy-to-browse store.
              </p>
            </div>
          </div>
        </section>

        <section className="page-section" id="contact">
          <div className="section-heading">
            <div>
              <h2>Need a hand?</h2>
              <p>
                We’re here to help you find the right product for your setup.
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Product;