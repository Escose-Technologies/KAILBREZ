// Validation utilities
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone) => {
  // Indian phone number format: +91 or 0 followed by 10 digits, or 10 digits
  const phoneRegex = /^(\+91|0)?[6-9]\d{9}$/;
  const cleanedPhone = phone.replace(/\s|-/g, '');
  return phoneRegex.test(cleanedPhone);
};

export const validateName = (name) => {
  return name.trim().length >= 2 && name.trim().length <= 50;
};

export const validateMessage = (message) => {
  return message.trim().length >= 10 && message.trim().length <= 1000;
};

export const getEmailError = (email) => {
  if (!email) return 'Email is required';
  if (!validateEmail(email)) return 'Please enter a valid email address';
  return '';
};

export const getPhoneError = (phone) => {
  if (!phone) return 'Phone number is required';
  if (!validatePhone(phone)) return 'Please enter a valid 10-digit phone number';
  return '';
};

export const getNameError = (name) => {
  if (!name) return 'Name is required';
  if (!validateName(name)) return 'Name must be between 2 and 50 characters';
  return '';
};

export const getMessageError = (message) => {
  if (!message) return 'Message is required';
  if (!validateMessage(message)) return 'Message must be between 10 and 1000 characters';
  return '';
};

