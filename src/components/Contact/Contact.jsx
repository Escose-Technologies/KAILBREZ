import { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import { sendEmail, sendEmailFallback } from '../../utils/emailService';
import './Contact.css';

const Contact = () => {
  const [generalForm, setGeneralForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'General',
    message: ''
  });
  const [bookingForm, setBookingForm] = useState({
    name: '',
    phone: '',
    service: 'Hotel Stay',
    date: '',
    guests: '',
    budget: '',
    message: ''
  });
  const [loading, setLoading] = useState({ general: false, booking: false });
  const [message, setMessage] = useState({ general: '', booking: '' });

  useEffect(() => {
    // Pre-select service from sessionStorage if available
    const selectedService = sessionStorage.getItem('selectedService');
    if (selectedService) {
      setGeneralForm(prev => ({ ...prev, service: selectedService }));
      sessionStorage.removeItem('selectedService');
    }
  }, []);

  const handleGeneralSubmit = async (e) => {
    e.preventDefault();
    setLoading({ ...loading, general: true });
    setMessage({ ...message, general: '' });

    try {
      const result = await sendEmail(generalForm, 'general');
      if (result.success) {
        setMessage({ ...message, general: 'Thank you! Your inquiry has been sent successfully.' });
        setGeneralForm({ name: '', email: '', phone: '', service: 'General', message: '' });
      } else {
        // Fallback to mailto
        sendEmailFallback(generalForm, 'general');
        setMessage({ ...message, general: 'Opening your email client...' });
      }
    } catch (error) {
      sendEmailFallback(generalForm, 'general');
      setMessage({ ...message, general: 'Opening your email client...' });
    } finally {
      setLoading({ ...loading, general: false });
    }
  };

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setLoading({ ...loading, booking: true });
    setMessage({ ...message, booking: '' });

    try {
      const result = await sendEmail(bookingForm, 'booking');
      if (result.success) {
        setMessage({ ...message, booking: 'Thank you! Your booking request has been sent successfully.' });
        setBookingForm({ name: '', phone: '', service: 'Hotel Stay', date: '', guests: '', budget: '', message: '' });
      } else {
        sendEmailFallback(bookingForm, 'booking');
        setMessage({ ...message, booking: 'Opening your email client...' });
      }
    } catch (error) {
      sendEmailFallback(bookingForm, 'booking');
      setMessage({ ...message, booking: 'Opening your email client...' });
    } finally {
      setLoading({ ...loading, booking: false });
    }
  };

  return (
    <section id="contact">
      {/* Contact Info & Map */}
      <section>
        <div className="container">
          <div className="contact-grid">
            <div>
              <div className="section-title" style={{ textAlign: 'left' }}>
                <h2>Get in Touch</h2>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon"><FaMapMarkerAlt /></div>
                <div>
                  <h4>Visit Us</h4>
                  <p>Niwaru Road, Lalchandpura,<br />Jaipur, Rajasthan</p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon"><FaPhone /></div>
                <div>
                  <h4>Call Us</h4>
                  <p><a href="tel:+918740867051">+91 8740867051</a></p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon"><FaEnvelope /></div>
                <div>
                  <h4>Email Us</h4>
                  <p><a href="mailto:info@kailbrez.com">info@kailbrez.com</a></p>
                </div>
              </div>
              <div className="contact-info-item">
                <div className="contact-icon"><FaWhatsapp /></div>
                <div>
                  <h4>WhatsApp</h4>
                  <p><a href="https://wa.me/918740867051" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></p>
                </div>
              </div>
            </div>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps?q=26.9814790,75.6861854&amp;hl=es;z=14&amp;output=embed"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KAILBREZ Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Forms */}
      <section className="bg-light">
        <div className="container">
          <div className="contact-grid">
            {/* General Inquiry Form */}
            <div className="card">
              <h3>General Inquiry</h3>
              <p className="mb-2">For services, products, and general questions.</p>
              <form onSubmit={handleGeneralSubmit}>
                <div className="form-group">
                  <label htmlFor="general-name">Name</label>
                  <input
                    type="text"
                    id="general-name"
                    name="name"
                    className="form-control"
                    required
                    value={generalForm.name}
                    onChange={(e) => setGeneralForm({ ...generalForm, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="general-email">Email</label>
                  <input
                    type="email"
                    id="general-email"
                    name="email"
                    className="form-control"
                    required
                    value={generalForm.email}
                    onChange={(e) => setGeneralForm({ ...generalForm, email: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="general-phone">Phone</label>
                  <input
                    type="tel"
                    id="general-phone"
                    name="phone"
                    className="form-control"
                    required
                    value={generalForm.phone}
                    onChange={(e) => setGeneralForm({ ...generalForm, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="general-service">Select Service</label>
                  <select
                    id="general-service"
                    name="service"
                    className="form-control"
                    value={generalForm.service}
                    onChange={(e) => setGeneralForm({ ...generalForm, service: e.target.value })}
                  >
                    <option value="General">General Inquiry</option>
                    <option value="Borewell">Borewell Drilling</option>
                    <option value="Pumps">Casing Pipes & Pumps</option>
                    <option value="Sanitary">Sanitary & Hardware</option>
                    <option value="Paints">Paints & Coatings</option>
                    <option value="Solar">Solar Energy</option>
                    <option value="RealEstate">Real Estate</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="general-message">Message</label>
                  <textarea
                    id="general-message"
                    name="message"
                    className="form-control"
                    required
                    rows="4"
                    value={generalForm.message}
                    onChange={(e) => setGeneralForm({ ...generalForm, message: e.target.value })}
                  />
                </div>
                {message.general && (
                  <div className={`form-message ${message.general.includes('Thank you') ? 'success' : 'info'}`}>
                    {message.general}
                  </div>
                )}
                <button type="submit" className="btn btn-primary" disabled={loading.general}>
                  {loading.general ? 'Sending...' : 'Submit Inquiry'}
                </button>
              </form>
            </div>

            {/* Hospitality Booking Form */}
            <div className="card">
              <h3>Hospitality Booking</h3>
              <p className="mb-2">Book hotels, resorts, or marriage gardens.</p>
              <form onSubmit={handleBookingSubmit}>
                <div className="form-group">
                  <label htmlFor="booking-name">Name</label>
                  <input
                    type="text"
                    id="booking-name"
                    name="name"
                    className="form-control"
                    required
                    value={bookingForm.name}
                    onChange={(e) => setBookingForm({ ...bookingForm, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="booking-phone">Phone</label>
                  <input
                    type="tel"
                    id="booking-phone"
                    name="phone"
                    className="form-control"
                    required
                    value={bookingForm.phone}
                    onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="booking-service">Event / Room Type</label>
                  <select
                    id="booking-service"
                    name="service"
                    className="form-control"
                    value={bookingForm.service}
                    onChange={(e) => setBookingForm({ ...bookingForm, service: e.target.value })}
                  >
                    <option value="Hotel Stay">Hotel Stay</option>
                    <option value="Resort Booking">Resort Booking</option>
                    <option value="Marriage Garden">Marriage Garden</option>
                    <option value="Banquet Hall">Banquet Hall</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="booking-date">Date(s)</label>
                  <input
                    type="date"
                    id="booking-date"
                    name="date"
                    className="form-control"
                    value={bookingForm.date}
                    onChange={(e) => setBookingForm({ ...bookingForm, date: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="booking-guests">Number of Guests</label>
                  <input
                    type="number"
                    id="booking-guests"
                    name="guests"
                    className="form-control"
                    min="1"
                    value={bookingForm.guests}
                    onChange={(e) => setBookingForm({ ...bookingForm, guests: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="booking-budget">Budget (Approx)</label>
                  <input
                    type="number"
                    id="booking-budget"
                    name="budget"
                    className="form-control"
                    placeholder="In INR"
                    value={bookingForm.budget}
                    onChange={(e) => setBookingForm({ ...bookingForm, budget: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="booking-message">Additional Details</label>
                  <textarea
                    id="booking-message"
                    name="message"
                    className="form-control"
                    rows="4"
                    value={bookingForm.message}
                    onChange={(e) => setBookingForm({ ...bookingForm, message: e.target.value })}
                  />
                </div>
                {message.booking && (
                  <div className={`form-message ${message.booking.includes('Thank you') ? 'success' : 'info'}`}>
                    {message.booking}
                  </div>
                )}
                <button type="submit" className="btn btn-secondary" disabled={loading.booking}>
                  {loading.booking ? 'Sending...' : 'Request Booking'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
};

export default Contact;


