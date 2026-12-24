import { NewsletterForm } from "./NewsletterForm";
import styles from "./Footer.module.css";
import { CONTACT } from "../lib/contact";

const FOOTER_LINKS = [
  { href: "#kamar", label: "Kamar" },
  { href: "#suasana", label: "Suasana" },
  { href: "#fasilitas", label: "Fasilitas" },
  { href: "#lokasi", label: "Lokasi" },
];

const CONTACTS = [
  { label: CONTACT.phone.display, href: CONTACT.phone.href, external: false },
  { label: CONTACT.email.display, href: CONTACT.email.href, external: false },
  { label: "WhatsApp", href: CONTACT.whatsapp.href, external: true },
  { label: "Instagram", href: CONTACT.instagram.href, external: true },
];

export function Footer() {
  return (
    <footer className={`on-dark ${styles.footer}`}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.identity}>
            <p className={styles.wordmark}>Wisma Cendana</p>
            <p className={styles.tagline}>Dua belas kamar di Sanggingan, Ubud.</p>
          </div>

          <nav className={`${styles.col} ${styles.navCol}`} aria-labelledby="footer-menginap">
            <h2 id="footer-menginap" className={styles.colTitle}>
              Menginap
            </h2>
            <ul className={styles.links}>
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={`${styles.col} ${styles.contactCol}`}>
            <h2 className={styles.colTitle}>Hubungi</h2>
            <ul className={styles.links}>
              {CONTACTS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${styles.col} ${styles.letter}`}>
            <h2 className={styles.colTitle}>Surat dari Wisma</h2>
            <p className={styles.letterText}>
              Empat kali setahun. Tentang panen, perbaikan, dan kamar yang kosong.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className={styles.legal}>
          <p className={styles.copyright}>© 2026 Wisma Cendana</p>

          <ul className={styles.legalLinks}>
            <li>
              <a href="/kebijakan-privasi">Kebijakan privasi</a>
            </li>
            <li>
              <a href="/syarat-pemesanan">Syarat pemesanan</a>
            </li>
          </ul>

          <p className={styles.lang} aria-label="Bahasa">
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
        </div>
      </div>
    </footer>
  );
}
