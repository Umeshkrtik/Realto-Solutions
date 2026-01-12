import { useEffect, useRef } from "react";
import "./Services.css";
import Residential from "../assets/Residential.webp";
import Commercial from "../assets/Commercial.webp";
import Strategic from "../assets/Strategic.webp";
import Technology from "../assets/Technology.webp";

const Services = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="services" id="services">
      <div className="services-header animate-top show">
        <h2>
          Our <span>Services</span>
        </h2>
        <div className="underline"></div>
      </div>

      <div className="services-grid">
        {[
          {
            img: Residential,
            title: "Residential",
            desc:
              "Our objective is to provide developers with perfect and comprehensive solutions.",
            anim: "animate-left",
            delay: "0s",
          },
          {
            img: Commercial,
            title: "Commercial",
            desc:
              "We offer consistent and excellent services in commercial real estate.",
            anim: "animate-right",
            delay: "0.15s",
          },
          {
            img: Strategic,
            title: "Strategic Advisory",
            desc:
              "Data-driven evaluation and strategic advice backed by research.",
            anim: "animate-left",
            delay: "0.3s",
          },
          {
            img: Technology,
            title: "Technology",
            desc:
              "Advanced technology solutions for modern real estate needs.",
            anim: "animate-right",
            delay: "0.45s",
          },
        ].map((item, i) => (
          <div
            key={i}
            ref={(el) => (cardsRef.current[i] = el)}
            className={`service-card ${item.anim}`}
            style={{ transitionDelay: item.delay }}
          >
            <img src={item.img} alt={item.title} className="services-icon" />
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
            <a href="#">Learn more →</a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
