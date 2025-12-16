import emailjs from '@emailjs/browser';

// Initialize EmailJS (you'll need to set these in environment variables)
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'your_service_id';
const TEMPLATE_ID_GENERAL = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_GENERAL || 'your_template_id';
const TEMPLATE_ID_BOOKING = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_BOOKING || 'your_template_id';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key';

export const sendEmail = async (formData, formType = 'general') => {
  try {
    const templateId = formType === 'booking' ? TEMPLATE_ID_BOOKING : TEMPLATE_ID_GENERAL;
    
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      message: formData.message || '',
      service: formData.service || 'General Inquiry',
      ...(formType === 'booking' && {
        date: formData.date || '',
        guests: formData.guests || '',
        budget: formData.budget || ''
      })
    };

    const response = await emailjs.send(
      SERVICE_ID,
      templateId,
      templateParams,
      PUBLIC_KEY
    );

    return { success: true, response };
  } catch (error) {
    console.error('EmailJS Error:', error);
    return { success: false, error };
  }
};

// Fallback to mailto if EmailJS is not configured
export const sendEmailFallback = (formData, formType = 'general') => {
  let subject = `Inquiry from Website: ${formData.service || 'General Inquiry'}`;
  let body = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message || ''}`;
  
  if (formData.service) body += `\nService Interested: ${formData.service}`;
  if (formData.guests) body += `\nNumber of Guests: ${formData.guests}`;
  if (formData.date) body += `\nDate: ${formData.date}`;
  if (formData.budget) body += `\nBudget: ${formData.budget}`;
  
  const mailtoLink = `mailto:info@kailbrez.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoLink;
  
  return { success: true, fallback: true };
};


