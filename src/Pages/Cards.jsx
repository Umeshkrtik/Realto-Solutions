import "./Cards.css";
import logo1 from "../assets/logo1.png";
import logo2 from "../assets/logo2.png";
import logo3 from "../assets/logo3.png";
import logo4 from "../assets/logo4.png";
import logo5 from "../assets/logo5.png";

const partners = [
  logo1,
  logo2,
  logo3,
  logo4,
  logo5,
];

export default function Cards() {
  return (
    <section className="partner-section">
      <h2>
        We are an <span>Authorized partner</span> of
      </h2>

      <div className="underline"></div>

      <div className="partner-slider">
        <div className="partner-track">
          {[...partners, ...partners].map((logo, i) => (
            <div className="partner-card" key={i}>
              <img src={logo} alt="partner logo" />
            </div>
          ))}
        </div>
      </div>

      <div className="dots">
        <span className="active"></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </section>
  );
}
