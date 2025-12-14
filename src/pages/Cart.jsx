import { useCart } from "../context/CartContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/cart.css";

function Cart() {
  const { cart, removeFromCart, checkout } = useCart();

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    alert("Purchase successful!");
    checkout(); 
  };

  return (
    <>
      <Header />

      <div className="cart-page">
        <h2>Your Cart 🛒</h2>

        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty</p>
        ) : (
          <>
            <div className="cart-list">
              {cart.map((item) => (
                <div className="cart-item" key={item._id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-info">
                    <h3>{item.name}</h3>
                    <p>Price: ₹{item.price}</p>
                    <p>Quantity: <strong>{item.qty}</strong></p>
                    <p>
                      Subtotal: ₹{item.price * item.qty}
                    </p>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item._id)}
                  >
                    ✖
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h3>Total: ₹{totalAmount}</h3>

              <button
                className="checkout-btn"
                onClick={handleCheckout}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>

      <Footer />
    </>
  );
}

export default Cart;
