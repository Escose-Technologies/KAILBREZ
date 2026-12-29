import {
  FaInstagram, FaFacebookF, FaLinkedinIn, FaTwitter,
  FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaDownload
} from 'react-icons/fa';
import { BsThreads } from 'react-icons/bs';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const link = (id, label) => (
    <li key={id}>
      <a href={`#${id}`} onClick={(e) => { e.preventDefault(); scrollToSection(id); }}>
        {label}
      </a>
    </li>
  );

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-brand">
            <img src="/assets/logo.png" alt="KailBrez Group logo" className="footer-logo" width="907" height="210" loading="lazy" />
            <p>Building Trust, Creating Future.</p>
            <div className="social-icons">
              <a href="https://instagram.com/kailbrezgroup" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="https://facebook.com/kailbrezgroup" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebookF />
              </a>
              <a href="https://linkedin.com/company/kailbrezgroup" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <FaLinkedinIn />
              </a>
              <a href="https://www.threads.net/@kailbrezgroup" target="_blank" rel="noopener noreferrer" aria-label="Threads">
                <BsThreads />
              </a>
              <a href="https://x.com/kailbrezgroup" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)">
                <FaTwitter />
              </a>
            </div>
            <button
              type="button"
              className="footer-install"
              onClick={() => window.dispatchEvent(new CustomEvent('kailbrez-install'))}
            >
              <FaDownload aria-hidden="true" /> Install KailBrez App
            </button>
          </div>
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              {link('home', 'Home')}
              {link('about', 'About Us')}
              {link('services', 'Services')}
              {link('team', 'Team')}
              {link('gallery', 'Gallery')}
              {link('faq', 'FAQ')}
              {link('contact', 'Contact')}
            </ul>
          </div>
          <div className="footer-col">
            <h3>Our Industries</h3>
            <ul className="footer-links">
              {link('borewell', 'Borewell Drilling')}
              {link('pumps', 'Casing Pipes & Pumps')}
              {link('sanitary', 'Sanitary, Electrical & Hardware')}
              {link('paints', 'Paints & Coatings')}
              {link('solar', 'Solar Energy Systems')}
            </ul>
          </div>
          <div className="footer-col">
            <h3>Contact Us</h3>
            <ul className="footer-links">
              <li>
                <FaMapMarkerAlt aria-hidden="true" />
                <span>Niwaru Road, Lalchandpura, Jaipur, Rajasthan 302012</span>
              </li>
              <li>
                <a href="tel:+918740867051">
                  <FaPhone aria-hidden="true" /> +91 8740867051
                </a>
              </li>
              <li>
                <a href="mailto:info@kailbrez.com">
                  <FaEnvelope aria-hidden="true" /> info@kailbrez.com
                </a>
              </li>
              <li>
                <FaClock aria-hidden="true" />
                <span>Open daily: 8:00 AM – 8:30 PM</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; {currentYear} KailBrez Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
