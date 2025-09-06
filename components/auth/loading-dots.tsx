import { cn } from "@/lib/utils"

export function LoadingDots() {
  return (
    <div className="flex space-x-1">
      {[0, 1, 2].map((dot) => (
        <div
          key={dot}
          className={cn(
            "h-2 w-2 rounded-full bg-white",
            "animate-bounce",
            dot === 1 && "animation-delay-200",
            dot === 2 && "animation-delay-400",
          )}
        />
      ))}
    </div>
  )
}

