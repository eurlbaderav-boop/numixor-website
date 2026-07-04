"use client";

import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type MagneticButtonBaseProps = {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
};

type MagneticButtonProps =
  | (MagneticButtonBaseProps &
      AnchorHTMLAttributes<HTMLAnchorElement> & {
        href: string;
      })
  | (MagneticButtonBaseProps &
      ButtonHTMLAttributes<HTMLButtonElement> & {
        href?: undefined;
      });

const variants = {
  primary:
    "border-orange-300/20 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white shadow-[0_18px_44px_rgba(249,115,22,0.20)] hover:shadow-[0_20px_54px_rgba(245,158,11,0.20)]",
  secondary:
    "border-white/[0.12] bg-white/[0.03] text-white shadow-[0_16px_42px_rgba(0,0,0,0.18)] hover:border-orange-300/30 hover:bg-white/[0.06] hover:text-orange-100",
};

export function MagneticButton({
  children,
  className = "",
  variant = "primary",
  ...props
}: MagneticButtonProps) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-all duration-300 ease-out hover:-translate-y-0.5 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${variants[variant]} ${className}`;

  if (typeof props.href === "string") {
    const { href, ...anchorProps } =
      props as AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

    return (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonHTMLAttributes<HTMLButtonElement>;

  return (
    <button className={classes} type="button" {...buttonProps}>
      {children}
    </button>
  );
}
