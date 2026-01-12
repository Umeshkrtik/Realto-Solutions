import "./Opportunity.css";
import cityImg from "../assets/img7.jpg"; // apni image ka path

const Opportunity = () => {
  return (
    <section className="opportunity-section">
      <div className="opportunity-container">

        {/* LEFT IMAGE AREA */}
        <div className="opportunity-image">
          <img src={cityImg} alt="Realto Opportunity" />
          <div className="opportunity-overlay">
            <h1>
              The <br />
              Realto Advisors <br />
              Opportunity
            </h1>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="opportunity-content">
          <div className="content-box">
            <h3>Our Mission</h3>
            <p>
              At Realto Advisors Pvt Ltd, we believe that everyone should have
              access to quality real estate services at a fair price.
            </p>
            <span>Read More</span>
          </div>

          <div className="divider"></div>

          <div className="content-box">
            <h3>Our Vision</h3>
            <p>
              Our vision is to bridge the gap in the realty industry by offering
              a platform that helps developers, investors, and customers find
              and discover only the best and exclusive opportunities in real
              estate.
            </p>
          </div>

          <div className="divider"></div>

          <div className="content-box">
            <h3>Our Goals</h3>
            <p>
              Aim to provide the best tools and resources for our clients to
              make the most informed real estate decisions possible. Appropriately
              assess and analyze the real estate market to identify opportunities
              accordingly.
            </p>
            <span>Read More</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Opportunity;
