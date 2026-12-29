import { FaEye, FaBullseye, FaHandshake, FaLightbulb, FaHeart, FaLeaf } from 'react-icons/fa';
import './About.css';

const About = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-title">
          <h2>Who We Are</h2>
          <p>One group for water, building material and clean energy.</p>
        </div>
        <div className="about-intro">
          <p>
            KailBrez Group serves farmers, contractors and homeowners across five industries —
            borewell drilling, casing pipes &amp; submersible pumps, sanitary, electrical &amp;
            hardware, paints &amp; coatings, and solar energy systems. With our own dola, DTH and
            rotary drilling machines and a complete range of material under one roof, customers get
            honest guidance and dependable service without running from shop to shop.
          </p>
          <button type="button" className="btn btn-primary" onClick={scrollToContact}>
            <FaHandshake aria-hidden="true" /> Talk to Our Team
          </button>
        </div>

        <div className="card-grid about-grid">
          <div className="card">
            <div className="card-icon"><FaEye aria-hidden="true" /></div>
            <h3>Our Vision</h3>
            <p>To be a trusted name known for integrity, innovation and sustainable growth, creating value for our customers and community.</p>
          </div>
          <div className="card">
            <div className="card-icon"><FaBullseye aria-hidden="true" /></div>
            <h3>Our Mission</h3>
            <ul className="mission-list">
              <li>To deliver superior quality products and services.</li>
              <li>To build long-term relationships based on trust.</li>
              <li>To innovate and adapt to changing market needs.</li>
              <li>To promote sustainable and eco-friendly practices.</li>
              <li>To empower our team and contribute to society.</li>
            </ul>
          </div>
        </div>

        <div className="section-title values-title">
          <h2>Our Core Values</h2>
        </div>
        <div className="card-grid values-grid">
          <div className="card">
            <div className="card-icon"><FaHandshake aria-hidden="true" /></div>
            <h3>Integrity</h3>
            <p>We conduct our business with the highest ethical standards.</p>
          </div>
          <div className="card">
            <div className="card-icon"><FaLightbulb aria-hidden="true" /></div>
            <h3>Innovation</h3>
            <p>We constantly seek new ways to improve and excel.</p>
          </div>
          <div className="card">
            <div className="card-icon"><FaHeart aria-hidden="true" /></div>
            <h3>Passion</h3>
            <p>We are passionate about what we do and how we do it.</p>
          </div>
          <div className="card">
            <div className="card-icon"><FaLeaf aria-hidden="true" /></div>
            <h3>Sustainability</h3>
            <p>We are committed to environmentally responsible practices.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
