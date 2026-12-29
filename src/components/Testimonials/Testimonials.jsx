import { testimonials } from '../../data/testimonials';
import './Testimonials.css';

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-light">
      <div className="container">
        <div className="section-title">
          <h2>Client Testimonials</h2>
          <p>What our valued customers have to say.</p>
        </div>
        <div className="card-grid">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="testimonial-card">
              <p className="testimonial-text">{testimonial.text}</p>
              <div className="client-info">
                <div className="client-avatar">{testimonial.initial}</div>
                <div className="client-name">
                  <h3>{testimonial.clientName}</h3>
                  <span>{testimonial.clientLocation}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;


