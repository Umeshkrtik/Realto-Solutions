import { useEffect, useRef } from "react";
import "./storyNumbers.css";
import icon1 from "../assets/icon4.webp";
import icon2 from "../assets/icon2.webp";
import icon3 from "../assets/icon3.webp";
import icon4 from "../assets/icon5.webp";
const stats = [
  { icon: icon1, value: 5, suffix: "+", label: "PROJECT LAUNCHES" },
  { icon: icon2, value: 250, suffix: "+", label: "UNITS SOLD" },
  { icon: icon3, value: 50, suffix: "", label: "PROJECT" },
  { icon: icon4, value: 25, suffix: "+", label: "EMPLOYEES" },
];

export default function StoryNumbers() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          section.classList.add("animate");
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(section);
  }, []);
  useEffect(() => {
  const counters = document.querySelectorAll(".story-card h3");

  counters.forEach(counter => {
    const target = +counter.dataset.target;
    const suffix = counter.dataset.suffix || "";
    let count = 0;

    const update = () => {
      const increment = target / 60;
      count += increment;

      if (count < target) {
        counter.innerText = Math.floor(count) + suffix;
        requestAnimationFrame(update);
      } else {
        counter.innerText = target + suffix;
      }
    };

    update();
  });
}, []);


  return (
    <section className="story-section" ref={sectionRef}>
      <h2 className="title">
        The Story In <span>Numbers</span>
      </h2>

      <div className="card-grid">
        {stats.map((item, i) => (
          <div className="story-card" key={i}>
            <img src={item.icon} alt="" />
            <h3 data-target={item.value} data-suffix={item.suffix}>0</h3>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
