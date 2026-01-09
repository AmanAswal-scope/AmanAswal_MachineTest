import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="container-fluid py-3 px-4 d-flex justify-content-between align-items-center">
      
      {/* Logo */}
      <Link to="/" className="text-pink fw-bold text-decoration-none">
        In Bisky
      </Link>

      {/* Balance */}
      <div className="text-white bg-dark px-3 py-2 rounded">
        10,000 <small>USD</small>
        <span className="ms-2 text-success">+</span>
      </div>

      {/* User */}
      <Link
        to="/account"
        className="text-white text-decoration-none"
      >
        John123 
      </Link>
    </header>
  );
}

export default Header;
