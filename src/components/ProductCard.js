import { useCart } from "../CartContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();

  const formattedPrice = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(product.price);

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        {product.badge && (
          <span className="product-badge">{product.badge}</span>
        )}

        <img
          className="product-image"
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
      </div>

      <div className="product-card-body">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">{product.name}</h3>

        {product.rating && (
          <p className="product-rating" aria-label={`Rated ${product.rating} out of 5`}>
            ★★★★★ <span>{product.rating} / 5</span>
          </p>
        )}

        <div className="product-card-footer">
          <span className="product-price">{formattedPrice}</span>

          <button
            className="add-to-cart-button"
            type="button"
            onClick={() => addToCart(product)}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;