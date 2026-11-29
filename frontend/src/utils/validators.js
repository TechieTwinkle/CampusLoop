import { COLLEGE_EMAIL_SUFFIXES } from '../config'

export function validateName(v) {
  const s = v.trim()
  if (!s) return 'Enter your full name.'
  if (s.length < 2) return 'Name is too short.'
  return ''
}

export function validateEmail(v) {
  const s = v.trim().toLowerCase()
  if (!s) return 'Enter your college email.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) return 'That does not look like an email address.'
  const domain = s.split('@')[1]
  if (!COLLEGE_EMAIL_SUFFIXES.includes(domain)) {
    return `Use your college email (ending in ${COLLEGE_EMAIL_SUFFIXES.join(', ')}).`
  }
  return ''
}

export function validatePassword(v) {
  if (!v) return 'Create a password.'
  if (v.length < 8) return 'Use at least 8 characters.'
  if (!/[A-Za-z]/.test(v) || !/\d/.test(v)) return 'Include at least one letter and one number.'
  return ''
}

export function validateConfirm(password, confirm) {
  if (!confirm) return 'Confirm your password.'
  if (password !== confirm) return 'Passwords do not match.'
  return ''
}

export function required(v, message) {
  return v ? '' : message
}

export function usernameFrom(name, email) {
  const base = (name || email.split('@')[0]).trim().toLowerCase().replace(/[^a-z0-9]+/g, '.')
  return base.replace(/^\.+|\.+$/g, '') || 'student'
}
