
function ProductCard({
  product,
  view,
  onAddToCart,
  onEdit,
  onDelete
}) {
  return (
    <div className="product-card">

      <div className="product-image">
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            e.target.src =
              "https://placehold.co/500x500/f8edf2/8b5268?text=LUMI+Beauty";
          }}
        />
      </div>

      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>

        <h3>{product.name}</h3>

        <p className="product-description">
          {product.description}
        </p>

        <h4>
          Rs. {Number(product.price).toLocaleString("en-PK")}
        </h4>

        {view === "customer" ? (

          <button
            className="add-btn"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </button>

        ) : (

          <div className="admin-actions">

            <button
              className="edit-btn"
              onClick={() => onEdit(product)}
            >
              Edit
            </button>

            <button
              className="delete-btn"
              onClick={() => onDelete(product.id)}
            >
              Delete
            </button>

          </div>

        )}

      </div>

    </div>
  );
}

export default ProductCard;
