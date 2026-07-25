const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateRequired(value) {
  return value.trim().length > 0;
}

export function validateEmail(value) {
  return emailPattern.test(value.trim());
}

export function validateContactFields(fields) {
  const errors = {};

  if (!validateRequired(fields.name)) {
    errors.fullName = "Please enter your full name.";
  }

  if (!validateRequired(fields.email)) {
    errors.email = "Please enter your email address.";
  } else if (!validateEmail(fields.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!validateRequired(fields.subject)) {
    errors.subject = "Please enter a subject.";
  }

  if (!validateRequired(fields.message)) {
    errors.message = "Please enter your message.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}
