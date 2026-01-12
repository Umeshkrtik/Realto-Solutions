import { useEffect } from "react";
import "./about.css";
import img2 from "../assets/img2.jpg";

const About = () => {
  useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      {
        threshold: 0.25,
      }
    );

    reveals.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about-section">
       
      <div className="about-container">
       
        
        {/* LEFT IMAGE */}
        <div className="about-image reveal left">
          <img src={img2} alt="About Realto" />
        </div>

        {/* RIGHT CONTENT */}
        <div className="about-content reveal right">
          <h2>
            India’s leading <span>RESIDENTIAL & COMMERCIAL</span> real estate
            advisory firm serving across 10+ cities
          </h2>

          <div className="line"></div>

          <p>
            The Realto Advisors one of Maharashtra’s fastest growing Real Estate
            Consulting firms. Over the last one year, the organisation has grown
            from strength to strength with 13+ years of leadership experience.
          </p>

          <ul>
            <li>Corporate Services</li>
            <li>Industrial & Warehouse</li>
            <li>Data Center</li>
            <li>Strategic Planning</li>
            <li>Investment Advisory</li>
            <li>Technical Support</li>
          </ul>
        </div>

      </div>
    </section>
  );
};

export default About;
