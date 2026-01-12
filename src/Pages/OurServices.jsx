import { useEffect, useRef } from "react";
import "./OurServices.css";
import img9 from "../assets/img9.png";
import img10 from "../assets/img10.png";
import img11 from "../assets/img11.png";
import img12 from "../assets/img12.png";

const services = [
  {
    id: "01",
    title: "Sales and Marketing",
    desc: "Realto Advisors excels in providing expert guidance on sales and marketing strategies. We help clients optimize their properties’ market positioning, pricing, and presentation.",
    img: img9,
  },
  {
    id: "02",
    title: "Project Funding",
    desc: "We offer strategic advice on project funding to support our clients’ real estate investments. Realto Advisors assists in identifying suitable financing options, including loans, equity partnerships, and alternative funding sources.",
    img: img10,
  },
  {
    id: "03",
    title: "Project Planning",
    desc: "Our consultants are skilled in project planning, right from the inception of an idea. We help clients select the ideal sites, assess market demand, and determine project feasibility.",
    img: img11,
  },
  {
    id: "04",
    title: "Technology Edge",
    desc: "Realto Advisors utilizes cutting-edge technology, including data analytics, advanced market research tools, and innovative marketing strategies, to offer clients the latest insights on market trends and investment opportunities.",
    img: img12,
  },
];

export default function OurServices() {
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

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="our-services-section">
      <h2 className="our-services-heading">
        Scope of <span>Services</span>
      </h2>

      <div className="our-services-grid">
        {services.map((item, index) => (
          <div
            className="our-service-card"
            key={item.id}
            ref={(el) => (cardsRef.current[index] = el)}
            style={{ transitionDelay: `${index * 0.2}s` }}
          >
            <img src={item.img} alt={item.title} />
            <div className="our-service-content">
              <h4>
                <span>{item.id}</span> {item.title}
              </h4>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
