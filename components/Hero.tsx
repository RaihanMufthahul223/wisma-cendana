import Image from "next/image";
import { BookingBar } from "./BookingBar";
import { BookingCta } from "./BookingCta";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <>
      <section id="hero" className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.media}>
          <div className={styles.curtain}>
            <div className={styles.drift}>
              <Image
                src="/images/hero-pendopo.webp"
                alt="Pendopo kayu jati dengan tiang berukir, lantai batu, dan taman hijau di luar"
                fill
                priority
                quality={60}
                sizes="100vw"
                className={styles.image}
              />
            </div>
          </div>
        </div>
        <div className={styles.scrim} aria-hidden="true" />

        <div className={styles.content}>
          <div className="container">
            <h1 id="hero-title" className={styles.title}>
              <span className={styles.line}>
                <span className={styles.lineInner}>Dua belas kamar.</span>
              </span>
              <span className={styles.line}>
                <span className={styles.lineInner}>Satu kebun cendana.</span>
              </span>
            </h1>

            <p className={`lead ${styles.lead}`}>
              Rumah Jawa tahun 1930 di tepi sawah Ubud. Jati aslinya masih berdiri, dinding kapurnya kami buat
              ulang.
            </p>

            <div className={styles.actions}>
              <BookingCta className="btn btn--primary" />
              <a href="#kamar" className={`link ${styles.linkLight}`}>
                Lihat kamar
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.bookingWrap}>
        <div className="container">
          <BookingBar />
        </div>
      </div>
    </>
  );
}
