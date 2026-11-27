function Navbar(props) {
  return (
    <nav className="navbar">
      <h2 className="logo">ShopEasy 🛍️</h2>

      <ul>
        <li>Home</li>
        <li>Products</li>
        <li>Categories</li>
        <li>Contact</li>
      </ul>

      <div className="cart">🛒 Cart ({props.count})</div>
    </nav>
  );
}

export default Navbar;
