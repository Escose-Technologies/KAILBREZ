import { useState, useEffect } from 'react';
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaWhatsapp, FaClock, FaDirections } from 'react-icons/fa';
import { sendEmail, sendEmailFallback } from '../../utils/emailService';
import { getEmailError, getPhoneError, getNameError, getMessageError } from '../../utils/validation';
import './Contact.css';

const SERVICE_LABELS = {
  General: 'General Inquiry',
  Borewell: 'Borewell Drilling',
  Pumps: 'Casing Pipes & Pumps',
  Sanitary: 'Sanitary, Electrical & Hardware',
  Paints: 'Paints & Coatings',
  Solar: 'Solar Energy'
};

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'General',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');
  const [errors, setErrors] = useState({ name: '', email: '', phone: '', message: '' });
  const [touched, setTouched] = useState({ name: false, email: false, phone: false, message: false });

  useEffect(() => {
    const applyService = (service) => {
      if (service && SERVICE_LABELS[service]) {
        setForm((prev) => ({ ...prev, service }));
      }
    };
    applyService(sessionStorage.getItem('selectedService'));
    sessionStorage.removeItem('selectedService');
    const onService = (event) => applyService(event.detail);
    window.addEventListener('kailbrez-service', onService);
    return () => window.removeEventListener('kailbrez-service', onService);
  }, []);

  const fieldError = (field, value) => {
    if (field === 'name') return getNameError(value);
    if (field === 'email') return getEmailError(value);
    if (field === 'phone') return getPhoneError(value);
    if (field === 'message') return getMessageError(value);
    return '';
  };

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: fieldError(field, value) }));
    }
  };

  const blurField = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: fieldError(field, form[field]) }));
  };

  const validate = () => {
    const newErrors = {
      name: getNameError(form.name),
      email: getEmailError(form.email),
      phone: getPhoneError(form.phone),
      message: getMessageError(form.message)
    };
    setErrors(newErrors);
    setTouched({ name: true, email: true, phone: true, message: true });
    return !Object.values(newErrors).some((error) => error !== '');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setStatus('');
    try {
      const result = await sendEmail(form, 'general');
      if (result.success) {
        setStatus('Thank you! Your enquiry has been sent successfully.');
        setForm({ name: '', email: '', phone: '', service: 'General', message: '' });
        setErrors({ name: '', email: '', phone: '', message: '' });
        setTouched({ name: false, email: false, phone: false, message: false });
      } else {
        sendEmailFallback(form, 'general');
        setStatus('Opening your email client...');
      }
    } catch {
      sendEmailFallback(form, 'general');
      setStatus('Opening your email client...');
    } finally {
      setLoading(false);
    }
  };

  const sendOnWhatsApp = () => {
    if (!validate()) return;
    const text = [
      'Namaste, KailBrez Group enquiry',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Service: ${SERVICE_LABELS[form.service] || form.service}`,
      `Message: ${form.message}`
    ].join('\n');
    window.open(`https://wa.me/918740867051?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  const renderField = (field, label, inputProps) => (
    <div className="form-group">
      <label htmlFor={`enquiry-${field}`}>{label}</label>
      <input
        id={`enquiry-${field}`}
        name={field}
        className={`form-control ${touched[field] && errors[field] ? 'error' : ''}`}
        value={form[field]}
        onChange={(e) => updateField(field, e.target.value)}
        onBlur={() => blurField(field)}
        {...inputProps}
      />
      {touched[field] && errors[field] && (
        <span className="error-message">{errors[field]}</span>
      )}
    </div>
  );

  return (
    <section id="contact">
      <div className="container">
        <div className="section-title">
          <h2>Get in Touch</h2>
          <p>Call, WhatsApp or send an enquiry — we reply during working hours.</p>
        </div>
        <div className="contact-grid">
          <div>
            <div className="contact-info-item">
              <div className="contact-icon"><FaMapMarkerAlt aria-hidden="true" /></div>
              <div>
                <h3>Visit Us</h3>
                <p>Niwaru Road, Lalchandpura,<br />Jaipur, Rajasthan 302012</p>
                <a
                  className="directions-link"
                  href="https://www.google.com/maps/dir/?api=1&destination=26.981472,75.686177"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaDirections aria-hidden="true" /> Get Directions
                </a>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-icon"><FaPhone aria-hidden="true" /></div>
              <div>
                <h3>Call Us</h3>
                <p><a href="tel:+918740867051">+91 8740867051</a></p>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-icon"><FaWhatsapp aria-hidden="true" /></div>
              <div>
                <h3>WhatsApp</h3>
                <p>
                  <a href="https://wa.me/918740867051" target="_blank" rel="noopener noreferrer">
                    Chat on WhatsApp
                  </a>
                </p>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-icon"><FaEnvelope aria-hidden="true" /></div>
              <div>
                <h3>Email Us</h3>
                <p><a href="mailto:info@kailbrez.com">info@kailbrez.com</a></p>
              </div>
            </div>
            <div className="contact-info-item">
              <div className="contact-icon"><FaClock aria-hidden="true" /></div>
              <div>
                <h3>Opening Hours</h3>
                <p>Open daily: 8:00 AM – 8:30 PM</p>
              </div>
            </div>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps?q=26.981472,75.686177&hl=en&z=15&output=embed"
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KailBrez Group location map"
              />
            </div>
          </div>

          <div className="card enquiry-card">
            <h3>Send an Enquiry</h3>
            <p className="mb-2">For borewell, material, solar and general questions.</p>
            <form onSubmit={handleSubmit} noValidate>
              {renderField('name', 'Name', { type: 'text', required: true, autoComplete: 'name', placeholder: 'Your name' })}
              {renderField('email', 'Email', { type: 'email', required: true, autoComplete: 'email', placeholder: 'you@example.com' })}
              {renderField('phone', 'Phone', { type: 'tel', required: true, autoComplete: 'tel', placeholder: '10-digit phone number' })}
              <div className="form-group">
                <label htmlFor="enquiry-service">Select Service</label>
                <select
                  id="enquiry-service"
                  name="service"
                  className="form-control"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                >
                  {Object.entries(SERVICE_LABELS).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="enquiry-message">Message</label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  className={`form-control ${touched.message && errors.message ? 'error' : ''}`}
                  required
                  rows="4"
                  maxLength={1000}
                  value={form.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  onBlur={() => blurField('message')}
                  placeholder="Your village/area and requirement (10-1000 characters)"
                />
                <div className="form-help">{form.message.length}/1000 characters</div>
                {touched.message && errors.message && (
                  <span className="error-message">{errors.message}</span>
                )}
              </div>
              {status && (
                <div className={`form-message ${status.includes('Thank you') ? 'success' : 'info'}`} role="status">
                  {status}
                </div>
              )}
              <button type="submit" className="btn btn-primary enquiry-submit" disabled={loading}>
                {loading ? 'Sending...' : 'Submit Enquiry'}
              </button>
              <button type="button" className="btn btn-whatsapp enquiry-submit" onClick={sendOnWhatsApp}>
                <FaWhatsapp aria-hidden="true" /> Send on WhatsApp
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
