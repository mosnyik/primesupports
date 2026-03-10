import { ReactNode } from 'react'

interface FormInputProps {
  label: string
  name: string
  type?: string
  placeholder?: string
  required?: boolean
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void
  error?: string
  icon?: ReactNode
  as?: 'input' | 'textarea' | 'select'
  options?: { value: string; label: string }[]
  rows?: number
  min?: string
}

export function FormInput({
  label,
  name,
  type = 'text',
  placeholder,
  required = false,
  value,
  onChange,
  onBlur,
  error,
  icon,
  as = 'input',
  options,
  rows,
  min,
}: FormInputProps) {
  const baseClasses = 'w-full px-4 py-3 rounded-xl border border-border bg-card text-card-foreground focus:border-secondary outline-none transition-colors font-body placeholder:text-muted-foreground'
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
          onBlur={onBlur}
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
          onBlur={onBlur}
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
          onBlur={onBlur}
          className={`${baseClasses} ${errorClasses}`}
          required={required}
          min={min}
        />
      )}

      {error && <p className={errorTextClasses}>{error}</p>}
    </div>
  )
}
