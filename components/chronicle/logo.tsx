import { cn } from "@/lib/utils"

/**
 * Clarity Suite's mark: a rounded tile in the theme's primary colour framing a
 * precision diamond lens and central focus point. Drawn with primary tokens so
 * it follows every light/dark preset in the customizer.
 */
export function ClarityMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-4 shrink-0", className)}>
      <rect width="24" height="24" rx="6.5" className="fill-primary" />
      <path
        d="M12 4.8L19.2 12L12 19.2L4.8 12Z"
        fill="none"
        strokeWidth="2.1"
        strokeLinejoin="round"
        className="stroke-primary-foreground"
      />
      <circle cx="12" cy="12" r="2.1" className="fill-primary-foreground" />
    </svg>
  )
}

export const ChronicleMark = ClarityMark
