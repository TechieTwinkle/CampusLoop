import { useId, useState } from 'react'
import { Icon } from '../Icons'

const inputCls =
  'w-full rounded-sm border bg-ink px-3.5 py-2.5 text-sm text-paper placeholder:text-muted/70 focus:border-lime focus:outline-none focus:ring-2 focus:ring-lime/30'

export function Field({ label, error, hint, type = 'text', className = '', ...rest }) {
  const id = useId()
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-paper">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={isPassword && show ? 'text' : type}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={describedBy}
          className={`${inputCls} ${error ? 'border-pink' : 'border-paper/20'} ${isPassword ? 'pr-11' : ''}`}
          {...rest}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? 'Hide password' : 'Show password'}
            aria-pressed={show}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-1.5 text-muted hover:text-paper"
          >
            <Icon name={show ? 'eyeOff' : 'eye'} size={18} />
          </button>
        )}
      </div>
      {error ? (
        <p id={`${id}-err`} role="alert" className="mt-1.5 text-xs text-pink">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

export function SelectField({ label, error, options, placeholder, className = '', ...rest }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-paper">
        {label}
      </label>
      <select
        id={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`${inputCls} ${error ? 'border-pink' : 'border-paper/20'}`}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {error && (
        <p id={`${id}-err`} role="alert" className="mt-1.5 text-xs text-pink">
          {error}
        </p>
      )}
    </div>
  )
}

export function TextAreaField({ label, error, hint, className = '', ...rest }) {
  const id = useId()
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-paper">
        {label}
      </label>
      <textarea
        id={id}
        aria-invalid={error ? 'true' : undefined}
        className={`${inputCls} resize-none ${error ? 'border-pink' : 'border-paper/20'}`}
        {...rest}
      />
      {error ? (
        <p role="alert" className="mt-1.5 text-xs text-pink">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  )
}
