import React, { useEffect } from "react";
import "./Career.css";

import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";

const services = [
  {
    title: "A Place of Profession that Supports Talent",
    image: img2,
    content: [
        "The employees at Realto Advisors is made up of creative, knowledgeable individuals who are interested about the field of real estate. We appreciate innovation and changes and always push ourselves to compete with one another. Our corporate conference attracts team members from all over the globe for a few days of exploring and community.",
      
     
    ],
  },
  {
    title: "Career Path",
    image: img3,
    reverse: true,
    content: [
      "The growth and progress of the “top minds in rental properties” is the basis of our performance as a consulting group. We take great pride in our dedication to helping our team members improve, supporting them as they break down boundaries and contribute fresh ideas.",
      "Depending on their unique passions and abilities, Realto advisers may take a variety of particular path over a successful long and successful career. As you take on an increasing number of role, we will guide you in knowing about and evaluating these opportunities.",
 
    ],
  },
    
];

export default function Career() {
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
        <span>Careers</span>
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
