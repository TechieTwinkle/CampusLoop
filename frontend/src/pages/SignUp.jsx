
import { useState } from 'react'
import AuthLayout from './AuthLayout'
import Button from '../components/ui/Button'
import { Field, SelectField } from '../components/ui/Field'
import { Link, navigate } from '../router'
import { useAuth } from '../context/AuthContext'
import { DEPARTMENTS, YEARS } from '../config'
import apiRequest from '../services/api'
import {
  validateName,
  validateEmail,
  validatePassword,
  validateConfirm,
  required,
} from '../utils/validators'

const empty = {
  name: '',
  email: '',
  password: '',
  confirm: '',
  department: '',
  year: '',
}

const yearNumber = {
  '1st year': 1,
  '2nd year': 2,
  '3rd year': 3,
  '4th year': 4,
  Postgraduate: 5,
}

export default function SignUp() {
  const { signIn } = useAuth()

  const [step, setStep] = useState('form')
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [code, setCode] = useState('')
  const [codeError, setCodeError] = useState('')
  const [serverError, setServerError] = useState('')
  const [resendNote, setResendNote] = useState('')

  const rules = {
    name: (v) => validateName(v.name),
    email: (v) => validateEmail(v.email),
    password: (v) => validatePassword(v.password),
    confirm: (v) => validateConfirm(v.password, v.confirm),
    department: (v) => required(v.department, 'Choose a department.'),
    year: (v) => required(v.year, 'Choose your year.'),
  }

  function bind(field) {
    return {
      value: values[field],
      error: errors[field],
      onChange: (e) => {
        const next = { ...values, [field]: e.target.value }
        setValues(next)

        if (errors[field]) {
          setErrors((er) => ({
            ...er,
            [field]: rules[field](next),
          }))
        }
      },
      onBlur: () => {
        setErrors((er) => ({
          ...er,
          [field]: rules[field](values),
        }))
      },
    }
  }

  async function submit(e) {
    e.preventDefault()
    setServerError('')

    const next = Object.fromEntries(
      Object.keys(rules).map((key) => [key, rules[key](values)])
    )

    setErrors(next)

    if (Object.values(next).some(Boolean)) return

    setLoading(true)

    try {
      const email = values.email.trim().toLowerCase()

      await apiRequest('/auth/register', {
        method: 'POST',
        body: {
          name: values.name.trim(),
          email,
          password: values.password,
          department: values.department,
          year: yearNumber[values.year],
        },
      })

      setValues((prev) => ({ ...prev, email }))
      setStep('verify')
    } catch (error) {
      setServerError(error.message)
    } finally {
      setLoading(false)
    }
  }

  async function verify(e) {
    e.preventDefault()
    setCodeError('')
    setServerError('')

    if (!/^\d{6}$/.test(code)) {
      setCodeError('Enter the 6-digit code.')
      return
    }

    setLoading(true)

    try {
      const email = values.email.trim().toLowerCase()

      await apiRequest('/auth/verify-otp', {
        method: 'POST',
        body: { email, otp: code },
      })

      const loginData = await apiRequest('/auth/login', {
        method: 'POST',
        body: {
          email,
          password: values.password,
        },
      })

      signIn(loginData.token, loginData.user)
      navigate('/app/home')
    } catch (error) {
      setServerError(error.message)
    } finally {
      setLoading(false)
    }
  }

  async function resendCode() {
    setServerError('')
    setResendNote('')
    setLoading(true)

    try {
      const data = await apiRequest('/auth/resend-otp', {
        method: 'POST',
        body: { email: values.email },
      })

      setResendNote(data.message || 'A new verification code has been sent.')
    } catch (error) {
      setServerError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      lineOne="Join"
      lineTwo="the loop"
      tagline="Create your account and get access to your campus: clubs, events and the people around you."
    >
      {step === 'form' ? (
        <form onSubmit={submit} noValidate className="flex flex-col gap-4">
          <h1 className="font-display text-2xl font-extrabold uppercase">
            Create account
          </h1>

          <Field
            label="Full name"
            autoComplete="name"
            placeholder="Your name"
            {...bind('name')}
          />

          <Field
            label="College email"
            type="email"
            autoComplete="email"
            placeholder="you@chitkara.edu.in"
            {...bind('email')}
          />

          <Field
            label="Password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            hint="Use letters and numbers."
            {...bind('password')}
          />

          <Field
            label="Confirm password"
            type="password"
            autoComplete="new-password"
            placeholder="Repeat password"
            {...bind('confirm')}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <SelectField
              label="Department"
              options={DEPARTMENTS}
              placeholder="Select department"
              {...bind('department')}
            />

            <SelectField
              label="Academic year"
              options={YEARS}
              placeholder="Select year"
              {...bind('year')}
            />
          </div>

          {serverError && (
            <p role="alert" className="text-sm text-red-400">
              {serverError}
            </p>
          )}

          <Button
            type="submit"
            variant="violet"
            size="lg"
            loading={loading}
            className="mt-1"
          >
            {loading ? 'Creating account…' : 'Create account'}
          </Button>

          <p className="text-center text-sm text-muted">
            Already have an account?{' '}
            <Link
              to="/signin"
              className="link-underline font-semibold text-lime"
            >
              Sign in
            </Link>
          </p>
        </form>
      ) : (
        <form onSubmit={verify} noValidate className="flex flex-col gap-4">
          <h1 className="font-display text-2xl font-extrabold uppercase">
            Verify your email
          </h1>

          <p className="text-sm leading-relaxed text-muted">
            Enter the 6-digit verification code sent to{' '}
            <span className="break-all font-semibold text-paper">
              {values.email}
            </span>
          </p>

          <Field
            label="6-digit code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            placeholder="123456"
            value={code}
            error={codeError}
            onChange={(e) => {
              setCode(e.target.value.replace(/\D/g, '').slice(0, 6))
              setCodeError('')
            }}
          />

          {serverError && (
            <p role="alert" className="text-sm text-red-400">
              {serverError}
            </p>
          )}

          {resendNote && (
            <p role="status" className="text-sm text-lime">
              {resendNote}
            </p>
          )}

          <Button
            type="submit"
            variant="violet"
            size="lg"
            loading={loading}
          >
            {loading ? 'Verifying…' : 'Verify and enter campus'}
          </Button>

          <div className="flex items-center justify-between text-sm">
            <button
              type="button"
              onClick={() => {
                setStep('form')
                setServerError('')
              }}
              className="link-underline text-muted hover:text-paper"
            >
              Back
            </button>

            <button
              type="button"
              onClick={resendCode}
              disabled={loading}
              className="link-underline font-semibold text-lime disabled:opacity-50"
            >
              Resend code
            </button>
          </div>
        </form>
      )}
    </AuthLayout>
  )
}
