import { cn } from "@/lib/cn";

export interface LogoProps {
  size?: number;
  className?: string;
}

export function Logo({ size = 28, className }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <rect width="48" height="48" rx="12" fill="#09090b" />
      <rect
        x="2"
        y="2"
        width="44"
        height="44"
        rx="10"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.5"
        fill="rgba(255,255,255,0.03)"
      />
      <path
        d="M13 17L20 24L13 31"
        stroke="#22d3ee"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="24" y1="17" x2="35" y2="17" stroke="#f4f4f5" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="24" y1="24" x2="32" y2="24" stroke="#71717a" strokeWidth="3.2" strokeLinecap="round" />
      <line x1="24" y1="31" x2="35" y2="31" stroke="#f4f4f5" strokeWidth="3.2" strokeLinecap="round" />
    </svg>
  );
}
