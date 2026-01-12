import "./Hero.css";
import heroImg from "../assets/img1.png";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content animate-left">
          <h1 className="hero-title">
            Get Professional <br />
            Assisment
          </h1>

          <p className="hero-text">
           |ALL |IN ONE | SOLUTION
              FOR REAL ESTATE BUSINESSES
           
</p>
<div className="hero-buttons">
         
            <button className="btn secondary">Free Trial</button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="hero-image animate-right">
          <img src={heroImg} alt="Real Estate Software" />
        </div>

      </div>
    </section>
  );
};

export default Hero;
