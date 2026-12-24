"use client";

import { useEffect, useRef, useState } from "react";
import { BookingCta } from "./BookingCta";
import styles from "./Navbar.module.css";

const LINKS = [
  { href: "#kamar", label: "Kamar", id: "kamar" },
  { href: "#suasana", label: "Suasana", id: "suasana" },
  { href: "#fasilitas", label: "Fasilitas", id: "fasilitas" },
  { href: "#lokasi", label: "Lokasi", id: "lokasi" },
];

function LangToggle({ className }: { className?: string }) {
  return (
    <p className={className} aria-label="Bahasa">
      <span className={styles.langActive} aria-current="true">
        ID
      </span>
      <span className={styles.langSep} aria-hidden="true">
        /
      </span>
      <span className={styles.langOff} aria-disabled="true">
        EN
      </span>
    </p>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      if (window.scrollY < 200) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((link) => document.getElementById(link.id)).filter(
      (element): element is HTMLElement => element !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  /* Panel mobile: kunci scroll, jebak fokus, Escape menutup, fokus kembali ke pemicu. */
  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const getFocusable = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button:not([disabled])") ?? []);

    getFocusable()[0]?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = getFocusable();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      menuBtnRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <div className={styles.inner}>
          <a href="#hero" className={styles.wordmark}>
            Wisma Cendana
          </a>

          <nav className={styles.nav} aria-label="Navigasi utama">
            <ul className={styles.links}>
              {LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={styles.link}
                    aria-current={active === link.id ? "location" : undefined}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <LangToggle className={styles.langGroup} />
            <BookingCta className={`btn btn--primary ${styles.cta}`}>Pesan</BookingCta>
          </nav>

          <button
            ref={menuBtnRef}
            type="button"
            className={styles.menuBtn}
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>

      {open ? (
        <div
          id="menu-mobile"
          ref={panelRef}
          className={styles.panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi"
        >
          <div className={styles.panelHeader}>
            <span className={styles.panelWordmark}>Wisma Cendana</span>
            <button type="button" className={styles.closeBtn} onClick={() => setOpen(false)}>
              Tutup
            </button>
          </div>

          <nav aria-label="Navigasi seluler">
            <ul className={styles.panelLinks}>
              {LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={styles.panelLink}
                    aria-current={active === link.id ? "location" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.panelFooter}>
            <LangToggle className={styles.langGroup} />
            <BookingCta
              className={`btn btn--primary ${styles.panelCta}`}
              onNavigate={() => setOpen(false)}
            >
              Pesan
            </BookingCta>
          </div>
        </div>
      ) : null}
    </>
  );
}
