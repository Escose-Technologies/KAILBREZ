import { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaDownload } from 'react-icons/fa';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'services', label: 'Services', href: '#services' },
    { id: 'team', label: 'Team', href: '#team' },
    { id: 'gallery', label: 'Gallery', href: '#gallery' },
    { id: 'faq', label: 'FAQ', href: '#faq' },
    { id: 'contact', label: 'Contact', href: '#contact', isButton: true }
  ];

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'team', 'gallery', 'faq', 'contact'];
      const scrollPosition = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    const handleScrollThrottled = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScrollThrottled, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollThrottled);
  }, []);

  const handleNavClick = (href) => {
    setIsMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="header">
      <div className="container nav-container">
        <a
          href="#home"
          className="logo"
          aria-label="KailBrez Group — Home"
          onClick={(e) => { e.preventDefault(); handleNavClick('#home'); }}
        >
          <img src="/assets/logo.png" alt="KailBrez Group logo" loading="eager" fetchPriority="high" width="907" height="210" />
        </a>
        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
        >
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
        <nav id="main-navigation" className={`nav-links ${isMenuOpen ? 'active' : ''}`} aria-label="Main navigation">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`${link.isButton ? 'nav-cta' : ''} ${activeSection === link.id ? 'active' : ''}`.trim()}
              aria-current={activeSection === link.id ? 'page' : undefined}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            className="nav-install"
            onClick={() => {
              setIsMenuOpen(false);
              window.dispatchEvent(new CustomEvent('kailbrez-install'));
            }}
          >
            <FaDownload aria-hidden="true" /> Install App
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
