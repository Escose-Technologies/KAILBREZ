import { FaInstagram, FaFacebookF, FaLinkedinIn, FaTwitter, FaMapMarkerAlt, FaPhone, FaEnvelope } from 'react-icons/fa';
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

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>KAILBREZ GROUP</h3>
            <p>Building Trust, Creating Future.</p>
            <div className="social-icons">
              <a 
                href="https://instagram.com/kailbrezgroup" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a 
                href="https://facebook.com/kailbrezgroup" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a 
                href="https://linkedin.com/company/kailbrezgroup" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn />
              </a>
              <a 
                href="https://www.threads.net/@kailbrezgroup" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="Threads"
              >
                <BsThreads />
              </a>
              <a 
                href="https://x.com/kailbrezgroup" 
                target="_blank" 
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
              >
                <FaTwitter />
              </a>
            </div>
          </div>
          <div className="footer-col">
            <h3>Quick Links</h3>
            <ul className="footer-links">
              <li>
                <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}>
                  Home
                </a>
              </li>
              <li>
                <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}>
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}>
                  Services
                </a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => { e.preventDefault(); scrollToSection('gallery'); }}>
                  Gallery
                </a>
              </li>
              <li>
                <a href="#contact" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>
                  Contact
                </a>
              </li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>Contact Us</h3>
            <ul className="footer-links">
              <li>
                <FaMapMarkerAlt style={{ marginRight: '8px', display: 'inline' }} />
                Niwaru Road, Lalchandpura
              </li>
              <li>
                <a href="tel:+918740867051">
                  <FaPhone style={{ marginRight: '8px', display: 'inline' }} />
                  +91 8740867051
                </a>
              </li>
              <li>
                <a href="mailto:info@kailbrez.com">
                  <FaEnvelope style={{ marginRight: '8px', display: 'inline' }} />
                  info@kailbrez.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; {currentYear} KAILBREZ Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

