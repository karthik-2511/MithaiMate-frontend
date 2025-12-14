import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminInventory from "./pages/AdminInventory";
import { CartProvider } from "./context/CartContext";
import Cart from "./pages/Cart.jsx";


function App() {
  return (
    <BrowserRouter>
    <CartProvider>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin/inventory" element={<AdminInventory />} />
        <Route path="/cart" element={<Cart />} />

      </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
