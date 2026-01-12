import "./footer.css";
import realtologo from "../assets/realtologo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo & About */}
        <div className="footer-section">
          <img src={realtologo} alt="Realto Solution" className="footer-logo" />
          <p className="footer-text">
            Realto Soft Solution is a leading software development company
            delivering innovative and scalable digital solutions.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/services">Services</a>
          <a href="/careers">Careers</a>
          <a href="/contact">Contact</a>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h4>Our Services</h4>
          <a href="/services">Web Development</a>
          <a href="/services">Mobile App Development</a>
          <a href="/services">UI/UX Design</a>
          <a href="/services">Software Solutions</a>
        </div>

        {/* Contact Info */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>Email: info@realtosolution.com</p>
          <p>Phone: +91 98765 43210</p>
          <p>Location: India</p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Realto Soft Solution. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
