import './LoadingSkeleton.css';

const LoadingSkeleton = () => {
  return (
    <section className="skeleton-section">
      <div className="container">
        <div className="skeleton-header">
          <div className="skeleton-title"></div>
          <div className="skeleton-subtitle"></div>
        </div>
        <div className="skeleton-grid">
          {[1, 2, 3].map((item) => (
            <div key={item} className="skeleton-card">
              <div className="skeleton-image"></div>
              <div className="skeleton-content">
                <div className="skeleton-line"></div>
                <div className="skeleton-line short"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LoadingSkeleton;

