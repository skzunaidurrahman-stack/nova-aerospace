import { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
};

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
        rounded-[32px]
        border border-white/10
        bg-white/5
        backdrop-blur-xl
        shadow-2xl
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-cyan-400/50
        hover:shadow-[0_0_45px_rgba(34,211,238,.18)]
        ${className}
      `}
    >
      {children}
    </div>
  );
}