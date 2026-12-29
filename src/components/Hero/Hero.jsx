import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-waves" aria-hidden="true">
        <span className="hero-ring ring-1" />
        <span className="hero-ring ring-2" />
        <span className="hero-ring ring-3" />
        <span className="hero-orb orb-green" />
        <span className="hero-orb orb-blue" />
      </div>
      <div className="container hero-content">
        <p className="hero-badge">5 Industries &middot; One Trusted Group</p>
        <h1>KAILBREZ <span className="hero-gradient-text">GROUP</span></h1>
        <p className="tagline">Building Trust, Creating Future</p>
        <p className="hero-copy">
          Borewell drilling with our own dola, DTH and rotary machines, casing pipes &amp; pumps,
          sanitary, electrical &amp; hardware, paints &amp; coatings, and solar energy systems —
          for farmers, contractors and homeowners.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary" onClick={() => scrollToSection('services')}>
            Explore Services
          </button>
          <a
            className="btn btn-whatsapp"
            href="https://wa.me/918740867051?text=Namaste%2C%20mujhe%20KailBrez%20Group%20se%20jaankari%20chahiye."
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp aria-hidden="true" /> WhatsApp Enquiry
          </a>
          <a className="btn btn-outline" href="tel:+918740867051">
            <FaPhoneAlt aria-hidden="true" /> +91 8740867051
          </a>
        </div>
        <div className="hero-stats">
          <div className="hero-stat">
            <strong>5</strong>
            <span>Industries</span>
          </div>
          <div className="hero-stat">
            <strong>3</strong>
            <span>Own drilling machines — dola, DTH, rotary</span>
          </div>
          <div className="hero-stat">
            <strong>7 Days</strong>
            <span>Open daily, 8:00 AM – 8:30 PM</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
