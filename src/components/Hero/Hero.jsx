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
      <div className="container hero-content">
        <h1>KAILBREZ GROUP</h1>
        <p className="tagline">Building Trust, Creating Future</p>
        <p className="mb-2">
          We are a diversified conglomerate committed to excellence across multiple industries. From
          infrastructure to hospitality, we deliver quality and innovation that builds lasting trust.
        </p>
        <div className="hero-buttons">
          <button 
            className="btn btn-primary" 
            onClick={() => scrollToSection('services')}
          >
            Explore Services
          </button>
          <button 
            className="btn btn-outline" 
            onClick={() => scrollToSection('contact')}
          >
            Enquire Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;


