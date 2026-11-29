
import { useState } from 'react'
import AuthLayout from './AuthLayout'
import Button from '../components/ui/Button'
import { Field } from '../components/ui/Field'
import { Link, navigate } from '../router'
import { useAuth } from '../context/AuthContext'
import apiRequest from '../services/api'
import { validateEmail, required } from '../utils/validators'

export default function SignIn() {
  const { signIn } = useAuth()

  const [values, setValues] = useState({
    email: '',
    password: '',
  })

  const [errors, setErrors] = useState({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  const rules = {
    email: (v) => validateEmail(v.email),
    password: (v) => required(v.password, 'Enter your password.'),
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
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: {
          email: values.email.trim().toLowerCase(),
          password: values.password,
        },
      })

      signIn(data.token, data.user)
      navigate('/app/home')
    } catch (error) {
      setServerError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      lineOne="Welcome"
      lineTwo="back"
      tagline="Sign in to continue to your campus."
    >
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <h1 className="font-display text-2xl font-extrabold uppercase">
          Sign in
        </h1>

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
          autoComplete="current-password"
          placeholder="Enter your password"
          {...bind('password')}
        />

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
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </Button>

        <p className="text-center text-sm text-muted">
          New here?{' '}
          <Link
            to="/signup"
            className="link-underline font-semibold text-lime"
          >
            Create an account
          </Link>
        </p>
      </form>
    </AuthLayout>
  )
}
