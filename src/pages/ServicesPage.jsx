import Services from "../components/sections/Services";
import servicesBanner from "../assets/services-banner-illustration.svg";
export default function ServicesPage() {
  return (
    <div className="inner-page">
      <div className="inner-page-intro inner-page-intro-with-art services-page-banner">
        <div className="inner-page-intro-copy">
          <span>CAREER & BUSINESS SOLUTIONS</span>
          <h1>Services designed to help you grow</h1>
          <p>
            Explore Career Lab Consulting's professional services and solutions.
          </p>
        </div>
        <div className="inner-page-intro-art">
          <img
            src={servicesBanner}
            alt="Illustration of connected digital business services"
          />
        </div>
      </div>
      <Services />
    </div>
  );
}
