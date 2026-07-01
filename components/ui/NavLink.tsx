"use client";

import Link from "next/link";

interface Props {
  href: string;
  children: React.ReactNode;
}

export default function NavLink({
  href,
  children,
}: Props) {
  return (
    <Link
      href={href}
      className="
        group
        relative
        text-sm
        font-medium
        uppercase
        tracking-[0.18em]
        text-slate-300
        transition-colors
        duration-300
        hover:text-white
      "
    >
      {children}

      <span
        className="
          absolute
          -bottom-3
          left-0
          h-[2px]
          w-0
          rounded-full
          bg-cyan-400
          transition-all
          duration-300
          group-hover:w-full
        "
      />
    </Link>
  );
}