"use client";

import { useRef, useState } from "react";
import type { FormEvent, MouseEvent } from "react";
import styles from "./QuestionForm.module.css";

type FieldName = "nama" | "email" | "tanggal" | "pertanyaan";
type Errors = Partial<Record<FieldName, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FIELD_ORDER: FieldName[] = ["nama", "email", "tanggal", "pertanyaan"];

function formatTanggal(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return "";
  return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(
    new Date(year, month - 1, day),
  );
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

export function QuestionForm() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [pertanyaan, setPertanyaan] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const namaRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const tanggalRef = useRef<HTMLInputElement>(null);
  const pertanyaanRef = useRef<HTMLTextAreaElement>(null);

  function clearError(field: FieldName) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
    setSent(false);
  }

  function focusField(field: FieldName) {
    if (field === "nama") namaRef.current?.focus();
    if (field === "email") emailRef.current?.focus();
    if (field === "tanggal") tanggalRef.current?.focus();
    if (field === "pertanyaan") pertanyaanRef.current?.focus();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const next: Errors = {};
    if (!nama.trim()) next.nama = "Isi nama supaya kami tahu harus memanggil siapa.";
    if (!EMAIL_PATTERN.test(email.trim())) next.email = "Email belum benar. Periksa lagi.";
    if (!tanggal) next.tanggal = "Isi tanggal menginap.";
    if (!pertanyaan.trim()) next.pertanyaan = "Isi pertanyaan dulu sebelum dikirim.";

    const firstInvalid = FIELD_ORDER.find((field) => next[field]);
    if (firstInvalid) {
      setErrors(next);
      setSent(false);
      focusField(firstInvalid);
      return;
    }

    setErrors({});
    setSent(true);
    setNama("");
    setEmail("");
    setTanggal("");
    setPertanyaan("");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate aria-labelledby="pertanyaan-title">
      <div className={styles.intro}>
        <h3 id="pertanyaan-title" className={styles.title}>
          Kirim pertanyaan
        </h3>
        <p className={styles.helper}>Kami balas dalam satu hari kerja. Semua kolom wajib diisi.</p>
      </div>

      <div className={styles.fields}>
        <div className="field">
          <label htmlFor="nama">Nama</label>
          <input
            ref={namaRef}
            id="nama"
            name="nama"
            type="text"
            autoComplete="name"
            required
            value={nama}
            onChange={(event) => {
              setNama(event.target.value);
              clearError("nama");
            }}
            aria-invalid={errors.nama ? true : undefined}
            aria-describedby={errors.nama ? "nama-error" : undefined}
          />
          {errors.nama ? (
            <p id="nama-error" className={styles.error} role="alert">
              {errors.nama}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            ref={emailRef}
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            spellCheck={false}
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              clearError("email");
            }}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <p id="email-error" className={styles.error} role="alert">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="tanggal">Tanggal menginap</label>
          <div className={`${styles.dateControl} ${errors.tanggal ? styles.dateControlError : ""}`}>
            <input
              ref={tanggalRef}
              id="tanggal"
              name="tanggal"
              type="date"
              className={styles.dateInput}
              required
              value={tanggal}
              onClick={openPicker}
              onChange={(event) => {
                setTanggal(event.target.value);
                clearError("tanggal");
              }}
              aria-invalid={errors.tanggal ? true : undefined}
              aria-describedby={errors.tanggal ? "tanggal-error" : undefined}
            />
            <span
              className={`${styles.dateValue} ${tanggal ? "" : styles.dateEmpty}`}
              aria-hidden="true"
            >
              {formatTanggal(tanggal) || "Pilih tanggal"}
            </span>
            <CalendarIcon />
          </div>
          {errors.tanggal ? (
            <p id="tanggal-error" className={styles.error} role="alert">
              {errors.tanggal}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="pertanyaan">Pertanyaan</label>
          <textarea
            ref={pertanyaanRef}
            id="pertanyaan"
            name="pertanyaan"
            className={styles.textarea}
            rows={4}
            placeholder="Misalnya: apakah kamar 3 bisa untuk tiga orang"
            required
            value={pertanyaan}
            onChange={(event) => {
              setPertanyaan(event.target.value);
              clearError("pertanyaan");
            }}
            aria-invalid={errors.pertanyaan ? true : undefined}
            aria-describedby={errors.pertanyaan ? "pertanyaan-error" : undefined}
          />
          {errors.pertanyaan ? (
            <p id="pertanyaan-error" className={styles.error} role="alert">
              {errors.pertanyaan}
            </p>
          ) : null}
        </div>
      </div>

      <button type="submit" className={`btn btn--primary ${styles.submit}`}>
        Kirim pertanyaan
      </button>

      {sent ? (
        <p id="pertanyaan-status" className={styles.success} role="status" aria-live="polite">
          Pertanyaan terkirim. Kami balas ke email dalam satu hari kerja.
        </p>
      ) : null}
    </form>
  );
}
