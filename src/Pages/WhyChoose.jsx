import { useEffect, useRef } from "react";
import "./whyChoose.css";
import img3 from "../assets/img3.jpg"; 
import icon1 from "../assets/icon1.png";
import icon2 from "../assets/icon2.png";
import icon3 from "../assets/icon3.png";

export default function WhyChoose() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      const rect = section.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight && rect.bottom > 0) {
        const progress = 1 - rect.top / windowHeight;
        section.style.setProperty("--scroll", progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);




  return (
    <section className="why-section" ref={sectionRef}>
      {/* LEFT IMAGE */}
      <div className="why-image">
        <img
          src={img3}
          alt="City Network"
        />
      </div>

      {/* RIGHT CARD */}
      <div className="why-card">
        <h2>Why choose Realto Advisors?</h2>
        <p className="desc">
          While we cover all aspects of professional real estate advisory,
          we can be competitive in delivering our commitments and making it
          a personal experience in the most logistically profitable way.
        </p>

        <div className="feature">
          <div className="icon-box">
           <img src={icon1} alt="" />

          </div>
          <div>
            <h4>Technology & Networking</h4>
            <p>
              We leverage technology to maximize efficiency while
              providing a wide range of connections.
            </p>
          </div>
        </div>

        <div className="feature">
          <div className="icon-box">
        <img src={icon2} alt="" />
          </div>
          <div>
            <h4>Partners Above All</h4>
            <p>
              We bring the right people together to challenge and grow
              your business.
            </p>
          </div>
          </div>
           <div className="feature">
          <div className="icon-box">
            <img src={icon3} alt="" />
        
          </div>
          <div>
            <h4>Infrastructure</h4>
            <p>
              We bring the right people together to challenge and grow
              your business.
            </p>
          </div>
          </div>
      </div>
    </section>
  );
}
