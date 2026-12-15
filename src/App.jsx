
import { useState, useEffect } from "react";
import "./App.css";

const initialProducts = [
  {
    id: 1,
    name: "Glow Face Serum",
    category: "Skincare",
    price: 1800,
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=500",
    description: "Hydrating serum for naturally glowing skin."
  },
  {
    id: 2,
    name: "Luxury Lipstick",
    category: "Makeup",
    price: 1200,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500",
    description: "Beautiful lipstick with a smooth finish."
  },
  {
    id: 3,
    name: "Daily Face Cream",
    category: "Skincare",
    price: 1500,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=500",
    description: "Moisturizing cream for everyday skincare."
  },
  {
    id: 4,
    name: "Rose Perfume",
    category: "Fragrance",
    price: 2500,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500",
    description: "A lovely floral fragrance."
  },
  {
    id: 5,
    name: "Makeup Brush Set",
    category: "Accessories",
    price: 2000,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500",
    description: "Soft brushes for flawless makeup."
  },
  {
    id: 6,
    name: "Vitamin C Cleanser",
    category: "Skincare",
    price: 1350,
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=500",
    description: "Gentle cleanser for fresh-looking skin."
  }
];

function App() {
  // Load products from LocalStorage
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem("beautyProducts");
    return saved ? JSON.parse(saved) : initialProducts;
  });

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("beautyCart");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [showCart, setShowCart] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    category: "Skincare",
    price: "",
    image: "",
    description: ""
  });

  // Save products and cart
  useEffect(() => {
    localStorage.setItem("beautyProducts", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("beautyCart", JSON.stringify(cart));
  }, [cart]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // CREATE and UPDATE
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.price || Number(formData.price) <= 0) {
      alert("Please enter a product name and a valid price.");
      return;
    }

    if (editingId !== null) {
      setProducts(products.map((product) =>
        product.id === editingId
          ? { ...formData, id: editingId, price: Number(formData.price) }
          : product
      ));
      alert("Product updated successfully!");
    } else {
      const newProduct = {
        ...formData,
        id: Date.now(),
        price: Number(formData.price)
      };

      setProducts([...products, newProduct]);
      alert("Product added successfully!");
    }

    resetForm();
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      category: "Skincare",
      price: "",
      image: "",
      description: ""
    });
    setEditingId(null);
    setShowForm(false);
  };

  // UPDATE: Load product into form
  const editProduct = (product) => {
    setFormData({
      ...product,
      price: String(product.price)
    });
    setEditingId(product.id);
    setShowForm(true);
  };

  // DELETE
  const deleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((product) => product.id !== id));
      alert("Product deleted successfully!");
    }
  };

  // ADD TO CART
  const addToCart = (product) => {
    setCart([...cart, product]);
    alert("Product added to cart!");
  };

  // Remove from cart
  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  // Search and category filtering
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  const total = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <a className="logo" href="#home">LUMI<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <button className="cart-btn" onClick={() => setShowCart(!showCart)}>
            🛍 Cart ({cart.length})
          </button>
          <button className="add-btn" onClick={() => {
            resetForm();
            setShowForm(true);
          }}>
            + Add Product
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">YOUR BEAUTY, YOUR GLOW</p>
          <h1>Discover Your <br />Natural Beauty.</h1>
          <p className="hero-text">
            Explore our beautiful collection of skincare,
            makeup and fragrance essentials.
          </p>
          <a href="#products" className="shop-btn">Explore Collection →</a>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1000"
            alt="Beauty products collection"
          />
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div>✧ Quality Beauty Products</div>
        <div>♡ Your Beauty Essentials</div>
        <div>✦ Simple Shopping Experience</div>
      </section>

      {/* PRODUCT SECTION */}
      <section className="products-section" id="products">

        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Explore Products</h2>
            <p>Find your everyday beauty essentials.</p>
          </div>
          <span className="product-count">{products.length} Products</span>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="filters">
          <input
            type="text"
            placeholder="Search beauty products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Skincare">Skincare</option>
            <option value="Makeup">Makeup</option>
            <option value="Fragrance">Fragrance</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        {/* ADD / EDIT FORM */}
        {showForm && (
          <div className="form-container">
            <h2>{editingId !== null ? "Edit Product" : "Add New Product"}</h2>

            <form onSubmit={handleSubmit}>
              <input
                name="name"
                placeholder="Product Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option>Skincare</option>
                <option>Makeup</option>
                <option>Fragrance</option>
                <option>Accessories</option>
              </select>
              <input
                name="price"
                type="number"
                min="1"
                placeholder="Price in Rs."
                value={formData.price}
                onChange={handleChange}
                required
              />
              <input
                name="image"
                type="url"
                placeholder="Product Image URL"
                value={formData.image}
                onChange={handleChange}
              />
              <textarea
                name="description"
                placeholder="Product Description"
                value={formData.description}
                onChange={handleChange}
              />
              <div className="form-buttons">
                <button type="submit" className="add-btn">
                  {editingId !== null ? "Update Product" : "Save Product"}
                </button>
                <button type="button" className="cancel-btn" onClick={resetForm}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}
        {/* PRODUCT CARDS */}
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-image">
                <img
                  src={product.image || "https://placehold.co/500x500/f5eee9/876b60?text=Beauty+Product"}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.src = "https://placehold.co/500x500/f5eee9/876b60?text=Beauty+Product";
                  }}
                />
                <span className="category-tag">{product.category}</span>
              </div>
              <div className="product-info">
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-bottom">
                  <strong>Rs. {Number(product.price).toLocaleString("en-PK")}</strong>
                  <button onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                </div>
               <div className="management-buttons">
                  <button onClick={() => editProduct(product)}>✎ Edit</button>
                  <button onClick={() => deleteProduct(product.id)}>✕ Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {filteredProducts.length === 0 && (
          <p className="empty-message">No products found. Try another search!</p>
        )}
      </section>
      {/* CART SECTION */}
      {showCart && (
        <section className="cart-section">
          <div className="cart-heading">
            <h2>Your Shopping Cart</h2>
            <button onClick={() => setShowCart(false)}>Close ✕</button>
          </div>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cart.map((item, index) => (
                <div className="cart-item" key={`${item.id}-${index}`}>
                  <span>{item.name} - Rs. {Number(item.price).toLocaleString("en-PK")}</span>
                  <button onClick={() => removeFromCart(index)}>Remove</button>
                </div>
              ))}
              <h3>Total: Rs. {total.toLocaleString("en-PK")}</h3>
              <button className="add-btn" onClick={() => {
                alert("Thank you for shopping with LUMI!");
                setCart([]);
              }}>
                Place Order
              </button>
            </>)}
        </section>
      )}
      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <p className="eyebrow">ABOUT LUMI</p>
        <h2>Beauty Made Simple.</h2>
        <p>
          LUMI is a beauty shopping experience designed to help you
          explore skincare, makeup and fragrance products in one place.</p>
      </section>
      {/* FOOTER */}
      <footer>
        <h2>LUMI<span>.</span></h2>
        <p>Discover your beauty. Embrace your glow.</p>
        <p>© 2026 LUMI Beauty Store. All rights reserved.</p>
      </footer>  </div>);}
export default App;
