"use client";

import { useRef, useState } from "react";
import type { FormEvent, MouseEvent } from "react";
import styles from "./BookingBar.module.css";

const GUEST_OPTIONS = [
  "1 dewasa",
  "2 dewasa",
  "3 dewasa",
  "4 dewasa",
  "1 dewasa, 1 anak",
  "2 dewasa, 1 anak",
  "2 dewasa, 2 anak",
  "3 dewasa, 2 anak",
  "4 dewasa, 2 anak",
];

type Message = { kind: "error" | "ok"; text: string } | null;

function formatTanggal(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return "";
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(year, month - 1, day),
  );
}

function hitungMalam(checkin: string, checkout: string) {
  if (!checkin || !checkout || checkout <= checkin) return 0;
  const [y1, m1, d1] = checkin.split("-").map(Number);
  const [y2, m2, d2] = checkout.split("-").map(Number);
  if (!y1 || !m1 || !d1 || !y2 || !m2 || !d2) return 0;
  const nights = Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86400000);
  return nights > 0 ? nights : 0;
}

/* Buka pemilih tanggal native saat kontrol diklik. Gagal diam-diam bila browser tidak mendukung. */
function openPicker(event: MouseEvent<HTMLInputElement>) {
  try {
    event.currentTarget.showPicker();
  } catch {
    // Input tanggal tetap bisa diisi lewat keyboard.
  }
}

function CalendarIcon() {
  return (
    <svg
      className={styles.calendarIcon}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

export function BookingBar() {
  const [checkin, setCheckin] = useState("2026-10-12");
  const [checkout, setCheckout] = useState("2026-10-14");
  const [guests, setGuests] = useState("2 dewasa");
  const [message, setMessage] = useState<Message>(null);
  const checkinRef = useRef<HTMLInputElement>(null);
  const checkoutRef = useRef<HTMLInputElement>(null);
  const malam = hitungMalam(checkin, checkout);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!checkin || !checkout) {
      setMessage({ kind: "error", text: "Isi tanggal masuk dan tanggal keluar" });
      (checkin ? checkoutRef : checkinRef).current?.focus();
      return;
    }

    if (checkout <= checkin) {
      setMessage({ kind: "error", text: "Tanggal keluar harus setelah tanggal masuk" });
      checkoutRef.current?.focus();
      return;
    }

    setMessage({
      kind: "ok",
      text: `Tanggal diterima untuk ${formatTanggal(checkin)} sampai ${formatTanggal(checkout)}. Pilih kamar di bawah untuk melihat tarif.`,
    });
  }

  return (
    <div id="cek-ketersediaan" className={styles.wrap}>
      <form
        className={styles.bar}
        onSubmit={handleSubmit}
        noValidate
        aria-label="Cek ketersediaan kamar"
      >
        <div className={`field ${styles.field}`}>
          <label htmlFor="checkin">Check-in</label>
          {/*
            Input tanggal native tetap dipakai untuk kalender dan keyboard.
            Tampilannya disembunyikan di balik nilai berformat Indonesia (12 Okt 2026).
          */}
          <div className={styles.dateControl}>
            <input
              ref={checkinRef}
              id="checkin"
              name="checkin"
              type="date"
              className={styles.dateInput}
              value={checkin}
              onClick={openPicker}
              onChange={(event) => {
                setCheckin(event.target.value);
                setMessage(null);
              }}
              aria-describedby={message ? "booking-status" : undefined}
            />
            <span
              className={`${styles.dateValue} ${checkin ? "" : styles.dateEmpty}`}
              aria-hidden="true"
            >
              {formatTanggal(checkin) || "Pilih tanggal"}
            </span>
            <CalendarIcon />
          </div>
        </div>

        <div className={`field ${styles.field}`}>
          <div className={styles.labelRow}>
            <label htmlFor="checkout">Check-out</label>
            {malam > 0 ? (
              <span className={styles.nights} aria-live="polite">
                {malam} malam
              </span>
            ) : null}
          </div>
          <div className={styles.dateControl}>
            <input
              ref={checkoutRef}
              id="checkout"
              name="checkout"
              type="date"
              className={styles.dateInput}
              value={checkout}
              min={checkin || undefined}
              onClick={openPicker}
              onChange={(event) => {
                setCheckout(event.target.value);
                setMessage(null);
              }}
              aria-describedby={message ? "booking-status" : undefined}
            />
            <span
              className={`${styles.dateValue} ${checkout ? "" : styles.dateEmpty}`}
              aria-hidden="true"
            >
              {formatTanggal(checkout) || "Pilih tanggal"}
            </span>
            <CalendarIcon />
          </div>
        </div>

        <div className={`field ${styles.field}`}>
          <label htmlFor="tamu">Tamu</label>
          <select
            id="tamu"
            name="tamu"
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
          >
            {GUEST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" className={`btn btn--primary ${styles.submit}`}>
          Cari kamar
        </button>

        {message ? (
          <p
            id="booking-status"
            className={`${styles.status} ${message.kind === "error" ? styles.error : ""}`}
            role={message.kind === "error" ? "alert" : "status"}
            aria-live={message.kind === "error" ? "assertive" : "polite"}
          >
            {message.text}
          </p>
        ) : null}
      </form>

      <p className={`meta ${styles.helper}`}>Pesan langsung ke resepsionis, tanpa biaya perantara.</p>
    </div>
  );
}
