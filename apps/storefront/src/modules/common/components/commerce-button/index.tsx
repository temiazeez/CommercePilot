import clsx from "clsx"
import { ButtonHTMLAttributes, forwardRef } from "react"

type CommerceButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "quiet"
}

const CommerceButton = forwardRef<HTMLButtonElement, CommerceButtonProps>(
  ({ className, variant = "primary", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={clsx(
        "inline-flex min-h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-700 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-stone-900 text-white hover:bg-stone-700",
        variant === "secondary" && "border border-stone-300 bg-white text-stone-950 hover:bg-stone-50",
        variant === "quiet" && "text-stone-700 hover:bg-stone-100 hover:text-stone-950",
        className
      )}
      {...props}
    />
  )
)

CommerceButton.displayName = "CommerceButton"

export default CommerceButton
