import { useId, useState } from 'react'
import { MIN_PASSWORD } from '../../lib/account'
import { inputClass } from './input'

interface Props {
  label: string
  value: string
  onChange: (value: string) => void
  /** Choosing a new password: shows the rule and lets password managers suggest one. */
  isNew?: boolean
}

export default function PasswordField({ label, value, onChange, isNew = false }: Props) {
  const id = useId()
  const [shown, setShown] = useState(false)
  return (
    <div className="mt-4 text-sm font-medium text-ink">
      <label htmlFor={id}>{label}</label>
      <div className="relative mt-1.5">
        <input
          id={id}
          required
          type={shown ? 'text' : 'password'}
          autoComplete={isNew ? 'new-password' : 'current-password'}
          autoCapitalize="none"
          spellCheck={false}
          minLength={isNew ? MIN_PASSWORD : undefined}
          maxLength={isNew ? 72 : undefined}
          aria-describedby={isNew ? `${id}-rule` : undefined}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${inputClass} pr-20`}
        />
        <button
          type="button"
          aria-label={shown ? 'Hide password' : 'Show password'}
          onClick={() => setShown((s) => !s)}
          className="absolute inset-y-0 right-1 min-w-16 rounded-2xl px-3 text-rose-deep"
        >
          {shown ? 'Hide' : 'Show'}
        </button>
      </div>
      {isNew && (
        <p id={`${id}-rule`} className="mt-1.5 font-normal text-ink-soft">
          At least {MIN_PASSWORD} characters.
        </p>
      )}
    </div>
  )
}
