

import "../../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>SOLE</h2>
          <p>Premium limited‑edition sneakers marketplace.</p>
        </div>

        <div className="footer-links">
          <h4>Navigation</h4>
          <p>Home</p>
          <p>Shop</p>
          <p>Cart</p>
          <p>Orders</p>
        </div>

        <div className="footer-links">
          <h4>Support</h4>
          <p>Help Center</p>
          <p>Shipping</p>
          <p>Returns</p>
          <p>Contact</p>
        </div>

        <div className="footer-social">
          <h4>Follow</h4>
          <div className="social-row">
            <span>Instagram</span>
            <span>Twitter</span>
            <span>Facebook</span>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 SOLE. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;