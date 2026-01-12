import { useEffect, useState } from "react";
import "./Slider.css";
import realtologo from "../assets/realtologo.png";


const slides = [
  {
    img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    logo: realtologo,
    brand: "|Realto | Solutions",
    title: "GODREJ SEVEN ORCHARD",
    location: "Joka, Kolkata",
    type: "2 & 3 BHK Residences",
  },
  {
    img: "https://images.unsplash.com/photo-1597047084897-51e81819a499",
    logo: realtologo,
    brand: "|Realto | Solutions",
    title: "LODHA BEL AIR",
    location: "Mumbai",
    type: "Premium Apartments",
  },
  {
  img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00",
  logo: realtologo,
  brand: "|Realto | Solutions",
    title: "DLF MIDTOWN",
  location: "Delhi",
  type: "Luxury Residences",
},
 {
    img: "https://images.unsplash.com/photo-1501183638710-841dd1904471",
    logo: realtologo,
    brand: "|Realto | Solutions",
    title: "PRESTIGE CITY",
    location: "Bangalore",
    type: "Smart Homes",
  },
];

export default function Slider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="slider-wrapper">
      <div
        className="slider-track"
        style={{ transform: `translateX(-${index * 100}vw)` }}
      >
        {slides.map((slide, i) => (
          <div className="slide" key={i}>
            {/* LEFT IMAGE 75% */}
            <div className="slide-image">
              <img src={slide.img} alt={slide.title} />
            </div>

        
            {/* RIGHT CONTENT 25% */}
            <div className="slide-content">
              <span>{slide.brand}</span>
              <h2>{slide.title}</h2>
              <p>{slide.location}</p>
              <p>{slide.type}</p>
              <button>View Details</button>
            </div>
          </div>
        ))}
      </div>
    </section>
    
  );
}
