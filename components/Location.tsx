import Image from "next/image";
import { Canting } from "./Canting";
import { QuestionForm } from "./QuestionForm";
import styles from "./Location.module.css";
import { CONTACT } from "../lib/contact";

const DISTANCES = [
  { place: "Museum Neka", detail: "600 m, 8 menit jalan kaki" },
  { place: "Pasar Ubud", detail: "1,4 km, 18 menit jalan kaki" },
  { place: "Monkey Forest", detail: "2,1 km, 26 menit jalan kaki" },
  { place: "Bandara Ngurah Rai", detail: "38 km, 75 menit berkendara" },
];

const CONTACTS: { label: string; value: string; href?: string; external?: boolean }[] = [
  { label: "Telepon", value: CONTACT.phone.display, href: CONTACT.phone.href, external: false },
  {
    label: "WhatsApp",
    value: CONTACT.whatsapp.display,
    href: CONTACT.whatsapp.href,
    external: true,
  },
  {
    label: "Email",
    value: CONTACT.email.display,
    href: CONTACT.email.href,
    external: false,
  },
  { label: "Resepsionis", value: "07.00-22.00 WITA" },
];

const HOURS = [
  { label: "Check-in", value: "mulai 14.00" },
  { label: "Check-out", value: "sampai 12.00" },
  { label: "Sarapan", value: "07.00-10.00" },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Wisma+Cendana%2C+Jalan+Raya+Sanggingan%2C+Ubud%2C+Bali";

export function Location() {
  return (
    <section id="lokasi" className="section" aria-labelledby="lokasi-title">
      <div className="container">
        <header className={styles.header}>
          <div className={styles.heading}>
            <h2 id="lokasi-title">Sanggingan, Ubud</h2>
            <Canting className={`canting ${styles.canting}`} />
          </div>
        </header>

        <div className={styles.layout}>
          <div className={styles.info}>
            <address className={styles.address}>
              <span className={styles.addressName}>Wisma Cendana</span>
              <span>Jalan Raya Sanggingan, Ubud</span>
              <span>Gianyar, Bali 80571</span>
            </address>

            <div className={styles.group}>
              <h3 className={styles.groupTitle}>Jarak</h3>
              <ul className={styles.list}>
                {DISTANCES.map((item) => (
                  <li key={item.place} className={styles.distance}>
                    <span className={styles.place}>{item.place}</span>
                    <span className={styles.detail}>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.group}>
              <h3 className={styles.groupTitle}>Kontak</h3>
              <ul className={styles.list}>
                {CONTACTS.map((item) => (
                  <li key={item.label} className={styles.pair}>
                    <span className={styles.pairLabel}>{item.label}</span>
                    {item.href ? (
                      <a
                        className={styles.contactLink}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                      >
                        {item.label === "Email" ? (
                          <>
                            {item.value.split("@")[0]}@<wbr />
                            {item.value.split("@")[1]}
                          </>
                        ) : (
                          item.value
                        )}
                      </a>
                    ) : (
                      <span className={styles.pairValue}>{item.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={styles.hours}>
            <h3 className={styles.groupTitle}>Jam</h3>
            <ul className={`${styles.list} ${styles.hoursList}`}>
              {HOURS.map((item) => (
                <li key={item.label} className={styles.pair}>
                  <span className={styles.pairLabel}>{item.label}</span>
                  <span className={styles.pairValue}>{item.value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.formCol}>
            <QuestionForm />
          </div>
        </div>

        <figure className={styles.map}>
          <div className={styles.mapFrame}>
            <Image
              src="/images/peta-sanggingan.webp"
              alt="Peta jalan Sanggingan, Ubud, dengan penanda Wisma Cendana di sisi barat Jalan Raya Sanggingan"
              fill
              quality={70}
              sizes="(min-width: 1280px) 1152px, (min-width: 1024px) calc(100vw - 128px), (min-width: 640px) calc(100vw - 80px), calc(100vw - 48px)"
              className={styles.mapImage}
            />
            <span className={styles.marker} aria-hidden="true">
              <span className={styles.markerDot} />
              <span className={styles.markerLabel}>Wisma Cendana</span>
            </span>
          </div>
          <figcaption className={styles.mapMeta}>
            <a
              className={styles.mapLink}
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Buka di Google Maps
            </a>
            <span className={styles.attribution}>
              ©{" "}
              <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">
                OpenStreetMap contributors
              </a>
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
