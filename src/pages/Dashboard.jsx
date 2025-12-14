import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { jwtDecode } from "jwt-decode";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/dashboard.css";
import { useCart } from "../context/CartContext";

function Dashboard() {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [sweets, setSweets] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  const [search, setSearch] = useState({
    name: "",
    category: "",
    minPrice: "",
    maxPrice: ""
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    const decoded = jwtDecode(token);
    setIsAdmin(decoded.role === "admin");

    fetchSweets();
  }, [navigate]);

  const fetchSweets = async () => {
    const res = await api.get("/sweets");
    setSweets(res.data);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const handleSearch = async () => {
    const query = new URLSearchParams(search).toString();
    const res = await api.get(`/sweets/search?${query}`);
    setSweets(res.data);
  };

  const handlePurchase = async (sweet) => {
    if (sweet.quantity <= 0) {
      alert("Out of stock");
      return;
    }

    try {
      await api.post(`/sweets/${sweet._id}/purchase`);
      addToCart(sweet);
      fetchSweets();
    } catch (err) {
      alert("Purchase failed");
    }
  };

  return (
    <>
      <Header onLogout={handleLogout} isAdmin={isAdmin} />

      <div className="dashboard">

        <div className="search-card">
          <h2>Find Your Favorite Sweet</h2>
          <div className="search-grid">
            <input placeholder="Name" onChange={(e) => setSearch({ ...search, name: e.target.value })} />
            <input placeholder="Category" onChange={(e) => setSearch({ ...search, category: e.target.value })} />
            <input placeholder="Min Price" type="number" onChange={(e) => setSearch({ ...search, minPrice: e.target.value })} />
            <input placeholder="Max Price" type="number" onChange={(e) => setSearch({ ...search, maxPrice: e.target.value })} />
            <button onClick={handleSearch}>Search</button>
          </div>
        </div>

        <h2 className="section-title">Available Sweets</h2>

        <div className="sweet-grid">
          {sweets.map((sweet) => (
            <div className="sweet-card" key={sweet._id}>
              <img src={sweet.image} alt={sweet.name} className="sweet-image" />

              <h3>{sweet.name}</h3>
              <p className="category">{sweet.category}</p>
              <p className="price">₹{sweet.price}</p>
              <p className="qty">Available: {sweet.quantity}</p>

              <button
                disabled={sweet.quantity === 0}
                onClick={() => handlePurchase(sweet)}
              >
                Purchase
              </button>
            </div>
          ))}
        </div>

      </div>

      <Footer />
    </>
  );
}

export default Dashboard;
