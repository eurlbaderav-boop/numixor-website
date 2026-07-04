import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type GlassCardProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
  hover?: boolean;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function GlassCard<T extends ElementType = "div">({
  as,
  children,
  className = "",
  hover = true,
  ...props
}: GlassCardProps<T>) {
  const Component = as || "div";
  const hoverClasses = hover
    ? "transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/[0.14] hover:bg-white/[0.055] hover:shadow-[0_24px_70px_rgba(249,115,22,0.10)] motion-reduce:hover:translate-y-0"
    : "";

  return (
    <Component
      className={`relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.03] shadow-[0_18px_60px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl ${hoverClasses} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
