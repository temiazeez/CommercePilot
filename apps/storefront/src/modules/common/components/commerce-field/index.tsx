import { InputHTMLAttributes, useId } from "react"

type CommerceFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
  hint?: string
}

export default function CommerceField({ label, error, hint, id, required, className, ...props }: CommerceFieldProps) {
  const generatedId = useId()
  const fieldId = id || generatedId
  const helpId = error || hint ? `${fieldId}-help` : undefined

  return (
    <div>
      <label htmlFor={fieldId} className="block text-sm font-medium text-stone-800">
        {label}{required && <span aria-hidden="true"> *</span>}
      </label>
      <input
        id={fieldId}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={helpId}
        className={`mt-2 min-h-11 w-full rounded-xl border bg-white px-3 text-base text-stone-950 outline-none transition-colors focus:border-amber-700 focus:ring-2 focus:ring-amber-200 ${error ? "border-red-700" : "border-stone-300"} ${className || ""}`}
        {...props}
      />
      {(error || hint) && <p id={helpId} role={error ? "alert" : undefined} className={`mt-2 text-sm ${error ? "text-red-800" : "text-stone-600"}`}>{error || hint}</p>}
    </div>
  )
}
