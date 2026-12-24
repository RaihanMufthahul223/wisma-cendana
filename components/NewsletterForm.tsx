"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import styles from "./NewsletterForm.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Message = { kind: "error" | "ok"; text: string } | null;

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<Message>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!EMAIL_PATTERN.test(email.trim())) {
      setMessage({ kind: "error", text: "Email belum benar. Periksa lagi." });
      inputRef.current?.focus();
      return;
    }

    setMessage({ kind: "ok", text: "Terkirim. Sampai ketemu di surat berikutnya." });
    setEmail("");
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate aria-label="Surat dari Wisma">
      <div className={styles.field}>
        <label htmlFor="surat-email">Email Anda</label>
        <div className={styles.row}>
          <div className={styles.inputWrap}>
            <input
              ref={inputRef}
              id="surat-email"
              name="surat-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              required
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setMessage(null);
              }}
              aria-invalid={message?.kind === "error" ? true : undefined}
              aria-describedby={message ? "surat-status" : undefined}
            />
          </div>
          <button type="submit" className={styles.submit}>
            Kirim
          </button>
        </div>
      </div>

      {message ? (
        <p
          id="surat-status"
          className={`${styles.status} ${message.kind === "error" ? styles.error : ""}`}
          role={message.kind === "error" ? "alert" : "status"}
          aria-live={message.kind === "error" ? "assertive" : "polite"}
        >
          {message.text}
        </p>
      ) : null}
    </form>
  );
}
