"use client";

import { useEffect, RefObject } from "react";
import { gsap } from "@/lib/gsap/animations";

export default function useReveal(
  ref: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    if (!ref.current) return;

    gsap.fromTo(
      ref.current,
      {
        opacity: 0,
        y: 80,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 82%",
        },
      }
    );
  }, [ref]);
}