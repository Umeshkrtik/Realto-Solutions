import React from "react";
import "./Contact.css";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaYoutube
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">

        {/* LEFT FORM */}
        <div className="contact-form">
          <span className="small-title">Contact Form</span>
          <h2>Drop Us Your Details</h2>
          <div className="underline"></div>

          <form>
            <div className="form-row">
              <input type="text" placeholder="Your Name" />
              <input type="number" placeholder="Your Number" />
            </div>

            <div className="form-row">
              <input type="email" placeholder="Your Email" />
              <input type="text" placeholder="Subject" />
            </div>

            <textarea placeholder="Message"></textarea>

            <div className="captcha">
              <label>What is 1 x 6 ?</label>
              <input type="text" placeholder="Type your answer" />
            </div>

            <button type="submit">Submit</button>
          </form>
        </div>

        {/* RIGHT INFO */}
        <div className="contact-info">
          <span className="small-title">Come Visit Us</span>
          <h2>Get In Touch With Us</h2>
          <div className="underline"></div>

          <div className="info-box">
            <FaMapMarkerAlt />
            <div>
              <h4>Office Address</h4>
              <p>The Space, Office no - 511, Kharadi, Pune - 411014</p>
            </div>
          </div>

          <div className="info-box">
            <FaPhoneAlt />
            <div>
              <h4>Our Phone Numbers</h4>
              <p>+91 9834900805</p>
            </div>
          </div>

          <div className="info-box">
            <FaEnvelope />
            <div>
              <h4>Our Email</h4>
              <p>realtoadvisors@gmail.com</p>
              <p>connect@realto.co.in</p>
            </div>
          </div>

          <div className="social-section">
            <h4>Follow Us</h4>
            <div className="social-icons">
              <a className="fb"><FaFacebookF /></a>
              <a className="tw"><FaTwitter /></a>
              <a className="yt"><FaYoutube /></a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
