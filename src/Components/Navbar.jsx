import { NavLink } from "react-router-dom";
import "./navbar.css";
import realtologo from "../assets/realtologo.png";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-container">

        {/* Logo */}
        <NavLink to="/" className="navbar-logo">
          <img src={realtologo} alt="Realto Solution" />
        </NavLink>

        {/* Menu */}
        <nav className="navbar-menu">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/services">Services</NavLink>
         <NavLink to="/career">Career</NavLink>
         <NavLink to="/blog">Blog</NavLink>
         <NavLink to="/faq">FAQ</NavLink>

          <NavLink to="/contact" className="contact-btn">
            Contact Us
          </NavLink>
        </nav>

      </div>
    </header>
  );
};

export default Navbar;
