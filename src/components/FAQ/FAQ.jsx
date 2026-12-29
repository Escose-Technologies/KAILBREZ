import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import './FAQ.css';

const faqs = [
  {
    q: 'What does KailBrez Group do?',
    a: 'KailBrez Group works across five industries: borewell drilling, casing pipes & submersible pumps, sanitary, electrical & hardware, paints & coatings, and solar energy systems — serving farmers, contractors and homeowners.'
  },
  {
    q: 'Which borewell drilling machines do you have?',
    a: 'We have our own dola, DTH and rotary drilling machines, so drilling can be matched to the ground conditions at your site.'
  },
  {
    q: 'Can I get casing pipe, column pipe and a pump from the same place?',
    a: 'Yes. Along with drilling, we supply casing pipes, column pipes, submersible pumps, cable and starters, so the complete borewell setup is available from one place.'
  },
  {
    q: 'How do I get a borewell enquiry or rate?',
    a: 'Call or WhatsApp us on +91 8740867051, or send the enquiry form on this page with your village or area and whether the borewell is for a farm or a home. We will guide you on survey, machine selection and the next steps.'
  },
  {
    q: 'What are your opening hours?',
    a: 'We are open every day from 8:00 AM to 8:30 PM.'
  },
  {
    q: 'Where are you located?',
    a: 'Niwaru Road, Lalchandpura, Jaipur, Rajasthan 302012. Use the Get Directions button in the contact section to reach us.'
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq">
      <div className="container">
        <div className="section-title">
          <h2>Frequently Asked Questions</h2>
          <p>Quick answers about our services. Still unsure? Call or WhatsApp us.</p>
        </div>
        <div className="faq-list">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.q} className={`faq-item ${isOpen ? 'open' : ''}`}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span>{item.q}</span>
                  <FaChevronDown aria-hidden="true" />
                </button>
                {isOpen && <p className="faq-answer">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
