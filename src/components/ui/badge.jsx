import React from "react"

export const Badge = React.forwardRef(({ className, ...props }, ref) => (
  <span
    ref={ref}
    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${className || ''}`}
    {...props}
  />
))
Badge.displayName = "Badge"