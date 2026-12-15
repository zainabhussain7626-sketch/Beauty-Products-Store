
import ProductCard from "./ProductCard";

function ProductList({
  products,
  view,
  onAddToCart,
  onEdit,
  onDelete
}) {
  return (
    <div className="product-grid">

      {products.length === 0 ? (

        <p className="empty-message">
          No products found.
        </p>

      ) : (

        products.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
            view={view}
            onAddToCart={onAddToCart}
            onEdit={onEdit}
            onDelete={onDelete}
          />

        ))

      )}

    </div>
  );
}

export default ProductList;
