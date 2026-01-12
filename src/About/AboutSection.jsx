import { useEffect, useRef } from "react";
import "./AboutSection.css";
import aboutImg from "../assets/img3.jpg"; // apni image ka path

const AboutSection = () => {
  const imgRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          imgRef.current.classList.add("zoom-show");
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(imgRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        
        {/* LEFT IMAGE */}
        <div className="about-image zoom-init" ref={imgRef}>
          <img src={aboutImg} alt="Investment Strategy" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-content">
          <span className="about-label">About Us</span>

          <h2>
            Investment performed with <br />
            <span>RESPONSIBLE APPROACH</span>
          </h2>

          <div className="about-underline"></div>

          <p>
            Realto Advisors is Maharashtra’s fastest growing real estate
            consulting firm. We understand that buying or selling a home
            or a project is one of the most important decisions you will
            make, and we strive to make the process as simple and
            straightforward as possible.
          </p>

          <div className="about-list">
            <ul>
              <li>Corporate Services</li>
              <li>Data Center</li>
              <li>Financial Advisor</li>
              <li>Investment Advisory</li>
              <li>Industrial & Warehouse Services</li>
              <li>Strategic Planning</li>
              <li>Project Selling Consultant</li>
              <li>Technical Support</li>
            </ul>

          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;
