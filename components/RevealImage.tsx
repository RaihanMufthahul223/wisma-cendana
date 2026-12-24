"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./RevealImage.module.css";

type RevealImageProps = {
  src: string;
  alt: string;
  sizes: string;
  /** Skala gambar 1.02 saat hover. Hanya untuk foto kamar, bukan detail material. */
  zoom?: boolean;
  /** Kelas tambahan untuk bingkai, mis. mengatur rasio lewat --ratio. */
  className?: string;
};

/*
 * Bingkai gambar 4:3 dengan tirai clip-path sekali saat masuk viewport.
 * Bingkai selalu punya aspect-ratio, jadi tidak ada layout shift.
 */
export function RevealImage({ src, alt, sizes, zoom = false, className = "" }: RevealImageProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    if (typeof IntersectionObserver === "undefined") {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frameRef}
      className={`${styles.frame} ${revealed ? styles.revealed : ""} ${zoom ? styles.zoom : ""} ${className}`.trim()}
    >
      <Image src={src} alt={alt} fill quality={70} sizes={sizes} className={styles.image} />
    </div>
  );
}
