import { useEffect, useState } from "react";
import "./Impact.css";
import img5 from "../assets/img5.jpg";
import img2 from "../assets/img2.jpg";

const testimonials = [
  {
    text: "Realto Advisors, Really the wise choice one can make for buying their dream home. They have a very enthusiastic team who all are always ready to help and solve the queries. Realto the best Realtor among all. Highly Recommend.",
    name: "Prema Jangle Rangari",
  },
  {
    text: "Excellent professional support and market knowledge. Their strategic advice helped us make the right investment decision.",
    name: "Rohit Mehta",
  },
  {
    text: "Highly reliable team with strong backend support. One of the best real estate advisory firms in India.",
    name: "Anjali Sharma",
  },
];

export default function Impact() {
  const [index, setIndex] = useState(0);

  /* ===== Auto Slider ===== */
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  /* ===== Scroll Reveal Animation ===== */
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");

    const revealOnScroll = () => {
      elements.forEach((el) => {
        const windowHeight = window.innerHeight;
        const top = el.getBoundingClientRect().top;
        if (top < windowHeight - 100) {
          el.classList.add("active");
        }
      });
    };

    window.addEventListener("scroll", revealOnScroll);
    revealOnScroll();

    return () => window.removeEventListener("scroll", revealOnScroll);
  }, []);

  return (
    <>
      {/* ===== Impact Hero (Fixed Background) ===== */}
      <section
        className="impact-hero"
        style={{ backgroundImage: `url(${img5})` }}
      >
        <div className="overlay reveal">
          <h2>
            Realto Advisors <span>Impact</span>
          </h2>

          <p>
            Our experience embraces a variety of asset classifications,
            including residential, office, retail, planned property, etc.
            across India’s major cities. We are the most reliable system
            marketing and sales company in the nation because of our capacity
            to span price ranges ranging from INR 20 lac to 50 cr.
          </p>

          <button className="cta-btn">CONTACT NOW</button>
        </div>
      </section>

      {/* ===== Testimonials ===== */}
      <section className="testimonials reveal">
        <div className="testimonial-left">
          <span className="label">Testimonials</span>

          <h3>
            Through the words of our <br /> Clients
          </h3>

          <div className="line"></div>

          <p>
            We are strategic partners for marketing residential & commercial
            projects. We offer 360 Degree marketing solutions including IT
            solutions, Branding & Backend services for Real Estate projects.
          </p>

          <div className="more-btn">
            <span>To See More Testimonials</span>
            <button>Click here</button>
          </div>
        </div>

        {/* ===== Right Slider Card ===== */}
        <div
          className="testimonial-right"
          style={{ backgroundImage: `url(${img2})` }}
        >
          <div className="quote">“</div>

          <p className="review">
            {testimonials[index].text}
          </p>

          <div className="stars">★★★★★</div>

          <h4>{testimonials[index].name}</h4>

          <div className="dots">
            {testimonials.map((_, i) => (
              <span
                key={i}
                className={i === index ? "active" : ""}
                onClick={() => setIndex(i)}
              ></span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
