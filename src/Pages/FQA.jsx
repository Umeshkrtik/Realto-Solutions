import React from "react";
import "./FQA.css";

import img1 from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/3.png";
import img4 from "../assets/4.png";
import img5 from "../assets/5.png";
import img6 from "../assets/6.png";
import img7 from "../assets/7.png";
import img8 from "../assets/8.png";
import img9 from "../assets/9.png";
import img10 from "../assets/10.png";
import img11 from "../assets/11.png";
import img12 from "../assets/12.png";
import img13 from "../assets/13.png";
import img14 from "../assets/14.png";
import img15 from "../assets/15.png";

/* ✅ Only existing images */
const fqaLogos = [
  img1, img2, img3, img4, img5, img6,
  img7, img8, img9, img10, img11, img12,
  img13, img14, img15,
];

const FQA = () => {
  return (
    <section className="clients-section">
      <div className="clients-header">
        <h2>
          Our <span>FQA</span>
        </h2>
        <div className="underline"></div>

        <p>
          Realto Advisors is given the opportunity to work with the founders of
          the property industry. Our project partners are the industry leaders,
          running from major national developers to prominent names in
          specialized fields.
        </p>
      </div>

      <div className="clients-grid">
        {fqaLogos.map((logo, index) => (
          <div className="client-card" key={index}>
            <img src={logo} alt={`fqa-logo-${index}`} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FQA;
 