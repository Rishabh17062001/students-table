export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateStudent({ name, email, age }) {
  const errors = {};
  if (!name || !name.trim()) errors.name = "Name is required";
  if (!email || !email.trim()) errors.email = "Email is required";
  else if (!EMAIL_RE.test(email.trim())) errors.email = "Invalid email format";
  if (age === undefined || age === null || age === "") errors.age = "Age is required";
  else if (Number.isNaN(Number(age))) errors.age = "Age must be a number";
  else if (Number(age) < 0 || Number(age) > 120) errors.age = "Age must be between 0 and 120";
  return errors;
}