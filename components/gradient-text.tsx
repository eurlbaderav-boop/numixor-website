import type { ReactNode } from "react";

export function GradientText({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent ${className}`}
    >
      {children}
    </span>
  );
}
