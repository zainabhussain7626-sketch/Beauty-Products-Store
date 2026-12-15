
function ProductForm({
  formData,
  setFormData,
  onSubmit,
  onCancel,
  editingId
}) {

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="form-container">

      <h2>
        {editingId !== null ? "Edit Product" : "Add New Product"}
      </h2>

      <form onSubmit={onSubmit}>

        {/* Product Name */}
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        {/* Product Category */}
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          <option value="Skincare">Skincare</option>
          <option value="Makeup">Makeup</option>
          <option value="Fragrance">Fragrance</option>
          <option value="Accessories">Accessories</option>
        </select>

        {/* Product Price */}
        <input
          type="number"
          name="price"
          placeholder="Price in Rs."
          min="1"
          value={formData.price}
          onChange={handleChange}
          required
        />

        {/* Product Image */}
        <input
          type="url"
          name="image"
          placeholder="Product Image URL"
          value={formData.image}
          onChange={handleChange}
        />

        {/* Product Description */}
        <textarea
          name="description"
          placeholder="Product Description"
          value={formData.description}
          onChange={handleChange}
        />

        {/* Buttons */}
        <div className="form-buttons">

          <button type="submit" className="add-btn">
            {editingId !== null ? "Update Product" : "Save Product"}
          </button>

          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
          >
            Cancel
          </button>

        </div>

      </form>

    </div>
  );
}

export default ProductForm;
