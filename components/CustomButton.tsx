"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";

export interface CustomButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  text?: string;
  href?: string;
  icon?: React.ReactNode;
  showDefaultIcon?: boolean;
  iconPosition?: "left" | "right";
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "secondary" | "outline";
  loading?: boolean;
  flying?: boolean;
  fullWidth?: boolean;
  className?: string;
}

/**
 * Reusable Custom Gradient Button for Galexis
 * Color Palette: #0700FF (Deep Blue) -> #9900FF (Electric Purple) -> #DCA7FF (Light Lilac)
 * Features:
 * - Directional linear gradient matching Screenshot 2
 * - Animated sheen/gleam effect on hover
 * - Interactive 360° Loop Flight Animation around button on Click/Submit
 * - Smooth hover scale and ambient colored glow
 * - Can act as standard <button> or Next.js <Link> via `href`
 * - Customizable text, icons, sizes, variants, and loading states
 */
export default function CustomButton({
  children,
  text,
  href,
  icon,
  showDefaultIcon = true,
  iconPosition = "right",
  size = "md",
  variant = "primary",
  loading = false,
  flying,
  fullWidth = false,
  className = "",
  disabled,
  onClick,
  type = "button",
  ...props
}: CustomButtonProps) {
  const [internalFlying, setInternalFlying] = useState(false);
  const isPlaneFlying = flying !== undefined ? flying : internalFlying;

  const content = text || children;

  // Size variations
  const sizeClasses = {
    sm: "h-10 px-4 text-xs sm:text-sm gap-1.5 rounded-[12px]",
    md: "h-[52px] sm:h-[54px] px-7 sm:px-8 text-[14.5px] sm:text-[15.5px] gap-2 sm:gap-2.5 rounded-[14px] sm:rounded-[16px]",
    lg: "h-14 sm:h-16 px-8 sm:px-10 text-base sm:text-lg gap-3 rounded-[18px]",
  };

  const radiusClasses = {
    sm: "rounded-[12px]",
    md: "rounded-[14px] sm:rounded-[16px]",
    lg: "rounded-[18px]",
  };

  // Base and variant styles
  const baseClasses =
    "relative group inline-flex items-center justify-center font-medium tracking-wide transition-all duration-300 ease-out cursor-pointer overflow-hidden select-none focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-transparent active:scale-[0.98]";

  // Variant glow / shadow styles
  const variantClasses = {
    primary:
      "text-white shadow-[0_4px_18px_rgba(153,0,255,0.42)] hover:shadow-[0_6px_28px_rgba(153,0,255,0.6)] hover:scale-[1.025] active:shadow-[0_2px_12px_rgba(153,0,255,0.4)]",
    secondary:
      "text-white shadow-lg hover:shadow-purple-500/20",
    outline:
      "text-[#7E22CE] hover:text-[#6B21A8] border border-[#A855F7] hover:bg-[#FAF5FF] hover:border-[#9333EA] active:scale-[0.98] shadow-sm",
  };

  // Gradient background style for primary variant matching Screenshot 2
  const primaryGradientStyle: React.CSSProperties =
    variant === "primary"
      ? {
          background:
            "linear-gradient(90deg, #0700FF 0%, #7A00FF 30%, #9900FF 60%, #DCA7FF 100%)",
        }
      : {};

  const disabledClasses =
    disabled || loading
      ? "opacity-60 cursor-not-allowed pointer-events-none scale-100 shadow-none"
      : "";

  const widthClass = fullWidth ? "w-full" : "w-auto";

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (showDefaultIcon && !loading) {
      setInternalFlying(true);
      setTimeout(() => {
        setInternalFlying(false);
      }, 650);
    }
    if (onClick) onClick(e);
  };

  // Default Paper Plane / Send Icon matching Screenshot 2 with Right Flight Animation
  const renderedIcon =
    loading ? (
      <Loader2 className="w-4 h-4 animate-spin text-white" />
    ) : icon ? (
      icon
    ) : showDefaultIcon ? (
      <span
        className={`inline-flex items-center justify-center transition-all ${
          isPlaneFlying
            ? "animate-plane-right z-30 pointer-events-none drop-shadow-[0_0_8px_rgba(255,255,255,0.9)]"
            : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-[17px] h-[17px] text-white fill-white transition-transform duration-300"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
        </svg>
      </span>
    ) : null;

  const innerContent = (
    <>
      {/* Background & Sheen Layer (Clipped to button radius) */}
      <span
        style={primaryGradientStyle}
        className={`absolute inset-0 w-full h-full overflow-hidden ${radiusClasses[size]} pointer-events-none ${
          variant === "secondary"
            ? "bg-white/10 backdrop-blur-md border border-white/20 group-hover:bg-white/20"
            : variant === "outline"
            ? "bg-transparent"
            : ""
        }`}
      >
        {variant === "primary" && (
          <span
            className="absolute inset-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                "linear-gradient(105deg, transparent 20%, rgba(255, 255, 255, 0.28) 50%, transparent 80%)",
              backgroundSize: "200% 100%",
              animation: "btnShine 1.5s infinite",
            }}
          />
        )}
      </span>

      {/* Button Text & Plane Content */}
      <span className="relative z-10 inline-flex items-center gap-2">
        {iconPosition === "left" && renderedIcon}
        <span
          className={`font-medium ${
            variant === "outline"
              ? "text-inherit"
              : "text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.25)]"
          }`}
        >
          {content}
        </span>
        {iconPosition === "right" && renderedIcon}
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass} ${disabledClasses} ${className}`}
      >
        {innerContent}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={handleClick}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass} ${disabledClasses} ${className}`}
      {...props}
    >
      {innerContent}
    </button>
  );
}
