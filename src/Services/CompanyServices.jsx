import React, { useEffect } from "react";
import "./CompanyServices.css";

import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";

const services = [
  {
    title: "Residential",
    image: img2,
    content: [
        "Our mission is to provide developers with perfect and comprehensive solutions that will minimize available inventory and price possibilities. To determine the most efficient cost per market value, we heavily rely on our research and analysis expertise. In order to increase profit of our customers, we provide crucial data that is in alignment with current market trends.",
      
      "Complete market trend analysis, pricing, and operations.",
      "Accurate marketing research for best pricing plans.",
      "Sales techniques to meet targets and improve conversions.",
      "Support with finance, operations, transactions, and evaluations."
    ],
  },
  {
    title: "Commercial",
    image: img3,
    reverse: true,
    content: [
      "We try difficult to provide consistent, excellent services to our clients for commercial properties so they can successfully achieve their goals. Hotels, flats, available to rent hostels, shopping center facilities, etc. are all acceptable for our Creative solutions.",
      "Effective marketing techniques to convert leads.",
      "Administrative management including credit and tax inspections.",
      "Developing partnerships with entrepreneurs.",
      "Assistance with legal challenges and rental agreements."
    ],
  },
  {
    title: "Strategic Advisory",
    image: img5,
    content: [
      "In order to assist our clients with the head ministration process, we provide significant statistics evaluation and market strategy backed by consumer research and analytical knowledge from our corporation.",
      "Strategy and execution roadmap creation.",
      "Destination guidance to increase reach and services.",
      "Complete trend signals and market insights."
    ],
  },
  {
    title: "Technology",
    image: img6,
    reverse: true,
    content: [
      "To satisfy the requirements and interests of consumers, the property market has been rapidly developing. Clients are more informed and have more targeted interests in terms to residences, commercial assets, and lands. The way a consumer sees a property and how it is offered has been completely transformed by the development of graphics and Immersive technologies. The following methods for promoting your product using our technology solution:",
      "3D property highlights for better engagement.",
      "Virtual showcasing of completed projects.",
      "Construction accuracy using 3D simulations."
    ],
  },
];

export default function CompanyServices() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate");
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = document.querySelectorAll(".os-section");
    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="os-wrapper">
      <h2 className="os-main-heading">
        Our <span>Services</span>
      </h2>

      {services.map((item, index) => (
        <div
          key={index}
          className={`os-section ${item.reverse ? "reverse" : ""}`}
        >
          <div className="os-content">
            <h3>{item.title}</h3>
            <ul>
              {item.content.map((text, i) => (
                <li key={i}>{text}</li>
              ))}
            </ul>
          </div>

          <div className="os-image">
            <img src={item.image} alt={item.title} />
          </div>
        </div>
      ))}
    </section>
  );
}
