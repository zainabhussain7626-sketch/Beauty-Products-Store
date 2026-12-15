
function Navbar({ view, setView, cartCount, onCartClick }) {
  return (
    <nav className="navbar">
      <div className="logo">
        LUMI<span>.</span>
      </div>
      <div className="nav-links">
        <button
          className={view === "customer" ? "active" : ""}
          onClick={() => setView("customer")} >
          Customer Store
        </button>
        <button
          className={view === "admin" ? "active" : ""}
          onClick={() => setView("admin")}
        >
          Admin Dashboard
        </button>
      </div>
      {view === "customer" && (
        <button className="cart-button" onClick={onCartClick}>
          Cart ({cartCount})
        </button>
      )}
    </nav>
  );
}
export default Navbar;
