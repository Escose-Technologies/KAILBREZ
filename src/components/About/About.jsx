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
    <section id="about">
      {/* Company Intro */}
      <section>
        <div className="container">
          <div className="section-title">
            <h2>Who We Are</h2>
          </div>
          <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
            <p className="mb-2">
              KAILBREZ Group is a dynamic and diversified conglomerate established with a vision to deliver excellence across multiple sectors. 
              From our humble beginnings, we have grown into a trusted name in Borewell Drilling, Sanitary & Hardware, Paints, Solar Energy, Real Estate, and Hospitality. 
              Our commitment to quality, innovation, and customer satisfaction drives everything we do.
            </p>
            <a href="/assets/KAILBREZ_Company_Profile.pdf" className="btn btn-primary" download>
              <FaHandshake style={{ marginRight: '8px' }} />
              Download Company Profile
            </a>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-light">
        <div className="container">
          <div className="card-grid">
            <div className="card">
              <div className="card-icon"><FaEye /></div>
              <h3>Our Vision</h3>
              <p>To be a global leader known for integrity, innovation, and sustainable growth, creating value for our customers and community.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaBullseye /></div>
              <h3>Our Mission</h3>
              <ul style={{ textAlign: 'left', marginTop: '1rem', listStyleType: 'disc', paddingLeft: '20px' }}>
                <li>To deliver superior quality products and services.</li>
                <li>To foster long-term relationships built on trust.</li>
                <li>To innovate and adapt to changing market needs.</li>
                <li>To promote sustainable and eco-friendly practices.</li>
                <li>To empower our team and contribute to society.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section>
        <div className="container">
          <div className="section-title">
            <h2>Our Core Values</h2>
          </div>
          <div className="card-grid">
            <div className="card">
              <div className="card-icon"><FaHandshake /></div>
              <h3>Integrity</h3>
              <p>We conduct our business with the highest ethical standards.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaLightbulb /></div>
              <h3>Innovation</h3>
              <p>We constantly seek new ways to improve and excel.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaHeart /></div>
              <h3>Passion</h3>
              <p>We are passionate about what we do and how we do it.</p>
            </div>
            <div className="card">
              <div className="card-icon"><FaLeaf /></div>
              <h3>Sustainability</h3>
              <p>We are committed to environmentally responsible practices.</p>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default About;


