"use client";

import { useEffect, useRef } from "react";

type CantingProps = {
  className?: string;
};

/*
 * Signature garis canting: garis 1px di bawah judul bagian, tergambar sekali
 * saat 60% elemen terlihat, lalu observer dilepas. Gaya ada di globals.css.
 */
export function Canting({ className = "canting" }: CantingProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      node.classList.add("is-drawn");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add("is-drawn");
            observer.disconnect();
          }
        }
      },
      { threshold: 0.6 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return <span ref={ref} className={className} aria-hidden="true" />;
}
