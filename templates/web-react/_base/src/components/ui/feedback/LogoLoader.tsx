import { motion } from "motion/react";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";

export interface LogoLoaderProps {
  variant?: "trace" | "orbit" | "wave";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP: Record<NonNullable<LogoLoaderProps["size"]>, { box: number; logo: number }> = {
  sm: { box: 32, logo: 16 },
  md: { box: 48, logo: 24 },
  lg: { box: 64, logo: 32 },
};

export function LogoLoader({
  variant = "orbit",
  size = "md",
  className,
}: LogoLoaderProps) {
  const { box, logo } = SIZE_MAP[size];

  if (variant === "trace") {
    return (
      <div
        aria-hidden="true"
        style={{ width: box, height: box }}
        className={cn("relative inline-flex items-center justify-center text-theme-text", className)}
      >
        <svg width={box} height={box} viewBox="0 0 40 40" fill="none" className="absolute inset-0">
          <rect
            x="3"
            y="3"
            width="34"
            height="34"
            rx="10"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="2.2"
          />
          <motion.rect
            x="3"
            y="3"
            width="34"
            height="34"
            rx="10"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeDasharray="36 100"
            animate={{ strokeDashoffset: [0, -136] }}
            transition={{ duration: 1.25, repeat: Infinity, ease: "linear" }}
          />
        </svg>
        <Logo size={logo} />
      </div>
    );
  }

  if (variant === "wave") {
    return (
      <div aria-hidden="true" className={cn("inline-flex flex-col items-center gap-2", className)}>
        <Logo size={logo + 4} />
        <svg width={box} height={12} viewBox="0 0 40 12" fill="none" className="text-theme-text">
          {[10, 20, 30].map((cx, i) => (
            <motion.circle
              key={cx}
              cx={cx}
              cy="6"
              r="2.6"
              fill="currentColor"
              animate={{ y: [0, -3.5, 0], opacity: [0.4, 1, 0.4] }}
              transition={{
                duration: 0.9,
                repeat: Infinity,
                delay: i * 0.14,
                ease: "easeInOut",
              }}
            />
          ))}
        </svg>
      </div>
    );
  }

  // Default: "orbit" — rotate outer square SVG around exact (20, 20) center with Logo inside
  return (
    <div
      aria-hidden="true"
      style={{ width: box, height: box }}
      className={cn("relative inline-flex items-center justify-center text-theme-text", className)}
    >
      <motion.svg
        width={box}
        height={box}
        viewBox="0 0 40 40"
        fill="none"
        animate={{ rotate: 360 }}
        transition={{ duration: 0.95, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0"
      >
        <circle
          cx="20"
          cy="20"
          r="17"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="2.2"
        />
        <path
          d="M20 3a17 17 0 0 1 17 17"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </motion.svg>
      <Logo size={logo} />
    </div>
  );
}
