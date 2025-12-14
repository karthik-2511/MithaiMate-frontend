import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { jwtDecode } from "jwt-decode";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/dashboard.css";

function AdminInventory() {
  const navigate = useNavigate();

  const [sweets, setSweets] = useState([]);
  const [image, setImage] = useState("");
  const [editData, setEditData] = useState({});

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    quantity: ""
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    const decoded = jwtDecode(token);
    if (decoded.role !== "admin") {
      alert("Admin access only");
      navigate("/dashboard");
      return;
    }

    fetchSweets();
  }, [navigate]);

  const fetchSweets = async () => {
    const res = await api.get("/sweets");
    setSweets(res.data);
  };

  const handleAddSweet = async (e) => {
    e.preventDefault();

    await api.post("/sweets", {
      ...form,
      image,
      price: Number(form.price),
      quantity: Number(form.quantity)
    });

    setForm({ name: "", category: "", price: "", quantity: "" });
    setImage("");
    fetchSweets();
  };

  const handleUpdate = async (id) => {
    const data = editData[id];
    if (!data || (!data.price && !data.quantity)) {
      alert("Enter price or quantity");
      return;
    }

    await api.put(`/sweets/${id}`, {
      ...(data.price && { price: Number(data.price) }),
      ...(data.quantity && { quantity: Number(data.quantity) })
    });

    setEditData((prev) => ({ ...prev, [id]: {} }));
    fetchSweets();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this sweet?")) return;
    await api.delete(`/sweets/${id}`);
    fetchSweets();
  };

  return (
    <>
      <Header
  isAdmin={true}
  onLogout={() => {
    localStorage.removeItem("token");
    navigate("/");
  }}
/>


      <div className="dashboard">
        <div className="admin-card">
  <h2>Inventory Management</h2>

  
  <div className="inventory-section">
    <h3>Add New Sweet</h3>

    <form onSubmit={handleAddSweet} className="admin-form">
      <input placeholder="Image URL" value={image} onChange={(e) => setImage(e.target.value)} required />
      <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
      <input placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
      <input placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
      <input placeholder="Quantity" type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })} required />
      <button>Add Sweet</button>
    </form>
  </div>

  
  <hr className="inventory-divider" />

 
  <div className="inventory-section">
    <h3>Update / Delete Sweets</h3>

    <div className="inventory-list">
      {sweets.map((sweet) => (
        <div className="inventory-row" key={sweet._id}>
          <span className="inventory-name">{sweet.name}</span>

          <input
            type="number"
            placeholder="New Price"
            value={editData[sweet._id]?.price || ""}
            onChange={(e) =>
              setEditData((prev) => ({
                ...prev,
                [sweet._id]: { ...prev[sweet._id], price: e.target.value }
              }))
            }
          />

          <input
            type="number"
            placeholder="New Qty"
            value={editData[sweet._id]?.quantity || ""}
            onChange={(e) =>
              setEditData((prev) => ({
                ...prev,
                [sweet._id]: { ...prev[sweet._id], quantity: e.target.value }
              }))
            }
          />

          <button type="button" onClick={() => handleUpdate(sweet._id)}>
  Update
</button>

<button
  type="button"
  className="danger"
  onClick={() => handleDelete(sweet._id)}
>
  Delete
</button>

        </div>
      ))}
    </div>
  </div>
</div>

      </div>

      <Footer />
    </>
  );
}

export default AdminInventory;
