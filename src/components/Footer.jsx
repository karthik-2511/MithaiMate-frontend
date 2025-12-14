import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-section">
        <h4>Sweet Shop</h4>
        <p>Serving traditional sweets with love and purity.</p>
      </div>

      <div className="footer-section">
        <h4>Contact</h4>
        <p>+91 98765 43210</p>
        <p>India</p>
      </div>

      <div className="footer-section">
        <h4>Follow Us</h4>
        <p>Instagram • Facebook • Twitter</p>
        <p className="copyright">© 2025 Sweet Shop</p>
      </div>
    </footer>
  );
}

export default Footer;
