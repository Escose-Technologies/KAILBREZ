import { lazy, Suspense } from 'react';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import Industries from './components/Industries/Industries';
import Footer from './components/Footer/Footer';
import SkipLink from './components/SkipLink/SkipLink';
import InstallApp from './components/InstallApp/InstallApp';
import './App.css';

const About = lazy(() => import('./components/About/About'));
const Services = lazy(() => import('./components/Services/Services'));
const Team = lazy(() => import('./components/Team/Team'));
const Gallery = lazy(() => import('./components/Gallery/Gallery'));
const Testimonials = lazy(() => import('./components/Testimonials/Testimonials'));
const FAQ = lazy(() => import('./components/FAQ/FAQ'));
const Contact = lazy(() => import('./components/Contact/Contact'));

import LoadingSkeleton from './components/LoadingSkeleton/LoadingSkeleton';

const LoadingFallback = () => <LoadingSkeleton />;

function App() {
  return (
    <div className="App">
      <SkipLink />
      <Header />
      <main id="main-content">
        <Hero />
        <WhyChooseUs />
        <Industries />
        <Suspense fallback={<LoadingFallback />}>
          <About />
          <Services />
          <Team />
          <Gallery />
          <Testimonials />
          <FAQ />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <InstallApp />
      <div className="mobile-action-bar">
        <a className="action-call" href="tel:+918740867051">
          <FaPhoneAlt aria-hidden="true" /> Call Now
        </a>
        <a
          className="action-whatsapp"
          href="https://wa.me/918740867051?text=Namaste%2C%20mujhe%20KailBrez%20Group%20se%20jaankari%20chahiye."
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaWhatsapp aria-hidden="true" /> WhatsApp
        </a>
      </div>
    </div>
  );
}

export default App;
