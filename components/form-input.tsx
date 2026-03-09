import { ReactNode } from 'react'

interface FormInputProps {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void
  error?: string
  icon?: ReactNode
  as?: 'input' | 'textarea' | 'select'
  options?: { value: string; label: string }[]
  rows?: number
}

export function FormInput({
  label,
  name,
  type = 'text',
  placeholder,
  required = false,
  value,
  onChange,
  error,
  icon,
  as = 'input',
  options,
  rows,
}: FormInputProps) {
  const baseClasses = 'w-full px-4 py-3 rounded-lg border-2 border-secondary/20 focus:border-secondary outline-none transition-colors font-body text-foreground placeholder:text-foreground/40'
  const errorClasses = error ? 'border-red-500 focus:border-red-500' : ''

  const containerClasses = 'mb-6'
  const labelClasses = 'block text-sm font-semibold text-primary mb-3'
  const errorTextClasses = 'text-red-500 text-xs mt-2'

  return (
    <div className={containerClasses}>
      <label htmlFor={name} className={labelClasses}>
        {icon && <span className="mr-2">{icon}</span>}
        {label}
        {required && <span className="text-secondary ml-1">*</span>}
      </label>

      {as === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          rows={rows || 4}
          className={`${baseClasses} ${errorClasses} resize-none`}
          required={required}
        />
      ) : as === 'select' ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className={`${baseClasses} ${errorClasses}`}
          required={required}
        >
          <option value="">{placeholder || 'Select an option'}</option>
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          type={type}
          name={name}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`${baseClasses} ${errorClasses}`}
          required={required}
        />
      )}

      {error && <p className={errorTextClasses}>{error}</p>}
    </div>
  )
}
