import React from "react";
import "./Blogs.css";
import blog1 from "../assets/img12.jpg";
import blog2 from "../assets/img13.jpg";
import blog3 from "../assets/img14.jpg";
import blog4 from "../assets/img15.jpg";

const blogsData = [
  {
    day: "15",
    month: "SEPTEMBER",
    year: "2023",
    title: "AI’s role in improving real estate management",
    image: blog1,
  },
  {
    day: "07",
    month: "SEPTEMBER",
    year: "2023",
    title: "What makes NRIs a significant force in real estate?",
    image: blog2,
  },
  {
    day: "22",
    month: "AUGUST",
    year: "2023",
    title: "Smart cities and the future of urban living",
    image: blog3,
  },
  {
    day: "10",
    month: "AUGUST",
    year: "2023",
    title: "How technology is transforming property investments",
    image: blog4,
  },
];

const Blogs = () => {
  return (
    <section className="blogs-section">
      <div className="blogs-header">
        <h2>
          Our <span>Blogs</span>
        </h2>
        <div className="underline"></div>
      </div>

      {blogsData.map((blog, index) => (
        <div
          className={`blog-row ${index % 2 !== 0 ? "reverse" : ""}`}
          key={index}
        >
          <div className="blog-left">
            <div className="date-box">
              <h3>{blog.day}</h3>
              <p>
                {blog.month}
                <br />
                {blog.year}
              </p>
            </div>

            <div className="blog-content">
              <h4>{blog.title}</h4>
              <a href="#">---- Read More</a>
            </div>
          </div>

          <div className="blog-image">
            <img src={blog.image} alt="blog" />
          </div>
        </div>
      ))}
    </section>
  );
};

export default Blogs;
