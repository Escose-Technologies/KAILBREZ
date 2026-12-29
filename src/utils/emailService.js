import emailjs from '@emailjs/browser';

// EmailJS credentials come from environment variables (set in Amplify console).
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'your_service_id';
const TEMPLATE_ID_GENERAL = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_GENERAL || 'your_template_id';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'your_public_key';

export const sendEmail = async (formData) => {
  try {
    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      message: formData.message || '',
      service: formData.service || 'General Inquiry'
    };

    const response = await emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID_GENERAL,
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
export const sendEmailFallback = (formData) => {
  const subject = `Inquiry from Website: ${formData.service || 'General Inquiry'}`;
  let body = `Name: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message || ''}`;
  if (formData.service) body += `\nService Interested: ${formData.service}`;

  const mailtoLink = `mailto:info@kailbrez.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  window.location.href = mailtoLink;

  return { success: true, fallback: true };
};
