interface GlowProps {
  className?: string;
}

export default function Glow({
  className = "",
}: GlowProps) {
  return (
    <div
      className={`
        absolute
        rounded-full
        bg-cyan-400/15
        blur-[120px]
        ${className}
      `}
    />
  );
}