const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const NG_PHONE = /^(\+234|0)[789][01]\d{8}$/

export function validateGuest(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Enter the name the ticket should carry.'
  if (!EMAIL.test(values.email.trim())) errors.email = 'Enter a valid email so we can send your ticket.'
  if (!NG_PHONE.test(values.phone.replace(/[\s-]/g, ''))) errors.phone = 'Enter a Nigerian number, e.g. 0803 123 4567.'
  return errors
}
