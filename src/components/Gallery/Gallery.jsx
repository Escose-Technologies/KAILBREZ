import { useState } from 'react';
import { galleryItems, galleryCategories } from '../../data/gallery';
import OptimizedImage from '../OptimizedImage/OptimizedImage';
import './Gallery.css';

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredItems = activeFilter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery">
      <div className="container">
        <div className="section-title">
          <h2>Our Projects</h2>
          <p>A glimpse into our diverse portfolio of work.</p>
        </div>

        {/* Filters */}
        <div className="filter-controls">
          {galleryCategories.map((category) => (
            <button
              key={category.id}
              className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <div key={item.id} className="gallery-item">
              <OptimizedImage 
                src={item.image} 
                alt={item.title} 
                loading="lazy" 
                decoding="async"
                fetchPriority="low"
              />
              <div className="gallery-overlay">
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;


