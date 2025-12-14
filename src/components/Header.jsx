import { useNavigate } from "react-router-dom";
import "../styles/header.css";
import logo from "../assets/sweet-logo.png"


function Header({ onLogout, isAdmin }) {
  const navigate = useNavigate();

  return (
    <header className="header">
      <div className="header-left">
  <img src={logo} alt="Sweet Shop Logo" className="logo" />
  <div>
    <h1>MithaiMate</h1>
    <span className="tagline">Your Sweet Business Partner</span>
  </div>
</div>


      <div className="header-right">
        {isAdmin && (
          <button
            className="inventory-btn"
            onClick={() => navigate("/admin/inventory")}
          >
            Inventory Management
          </button>
        )}
        <button
  className="cart-btn"
  onClick={() => navigate("/cart")}
>
  Cart
</button>
        <button className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;
