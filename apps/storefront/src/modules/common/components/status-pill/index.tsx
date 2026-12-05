import clsx from "clsx"
import { HTMLAttributes } from "react"

type Status = "pending" | "live" | "attention"

export default function StatusPill({ status, className, ...props }: HTMLAttributes<HTMLSpanElement> & { status: Status }) {
  const label = status === "pending" ? "Review in progress" : status === "live" ? "Live" : "Needs attention"
  return <span className={clsx("inline-flex rounded-full px-3 py-1 text-sm font-medium", status === "pending" && "bg-amber-100 text-amber-900", status === "live" && "bg-emerald-100 text-emerald-900", status === "attention" && "bg-red-100 text-red-900", className)} {...props}>{label}</span>
}
