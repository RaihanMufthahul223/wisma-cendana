"use client";

import type { MouseEvent, ReactNode } from "react";

type BookingCtaProps = {
  className?: string;
  children?: ReactNode;
  /** Dipanggil sebelum fokus berpindah, mis. untuk menutup panel menu mobile. */
  onNavigate?: () => void;
};

/*
 * Aksi yang membuka booking bar dan memindahkan fokus ke field Check-in.
 * Dipakai di Navbar ("Pesan") dan Hero ("Cek ketersediaan").
 */
export function BookingCta({ className = "btn btn--primary", children = "Cek ketersediaan", onNavigate }: BookingCtaProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    onNavigate?.();

    const input = document.getElementById("checkin");
    if (!(input instanceof HTMLInputElement)) {
      window.location.hash = "cek-ketersediaan";
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => {
      input.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
      input.focus({ preventScroll: true });
    });
  }

  return (
    <a href="#cek-ketersediaan" className={className} onClick={handleClick}>
      {children}
    </a>
  );
}
