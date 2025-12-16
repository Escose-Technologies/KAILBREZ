import { lazy, Suspense } from 'react';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import Industries from './components/Industries/Industries';
import Footer from './components/Footer/Footer';
import SkipLink from './components/SkipLink/SkipLink';
import './App.css';

// Lazy load components below the fold for better performance
const About = lazy(() => import('./components/About/About'));
const Services = lazy(() => import('./components/Services/Services'));
const Team = lazy(() => import('./components/Team/Team'));
const Gallery = lazy(() => import('./components/Gallery/Gallery'));
const Testimonials = lazy(() => import('./components/Testimonials/Testimonials'));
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
          <Contact />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
