import { BookingCta } from "./BookingCta";
import { Canting } from "./Canting";
import { RevealImage } from "./RevealImage";
import styles from "./Rooms.module.css";

const PRICE_NOTE = "per malam, termasuk sarapan untuk dua orang";

type RoomDetailsProps = {
  headingId: string;
  number: number;
  name: string;
  meta: string;
  description: string;
  price: string;
  status: string;
};

function RoomDetails({ headingId, number, name, meta, description, price, status }: RoomDetailsProps) {
  return (
    <>
      <h3 id={headingId} className={styles.name}>
        <span className={styles.number}>Kamar {number}</span> {name}
      </h3>
      <p className={styles.meta}>{meta}</p>
      <p className={styles.description}>{description}</p>
      <p className={styles.price}>
        <span className={styles.amount}>{price}</span>{" "}
        <span className={styles.priceNote}>{PRICE_NOTE}</span>
      </p>
      <p className={styles.status}>
        <span className={styles.dot} aria-hidden="true" /> {status}
      </p>
      <BookingCta className={`link ${styles.link}`}>Pesan kamar {number}</BookingCta>
    </>
  );
}

export function Rooms() {
  return (
    <section id="kamar" className={`section ${styles.section}`} aria-labelledby="kamar-title">
      <div className="container">
        <header className={styles.header}>
          <div className={styles.heading}>
            <h2 id="kamar-title">Tiga dari dua belas</h2>
            <Canting className={`canting ${styles.canting}`} />
          </div>
          <p className={styles.subtitle}>
            Setiap kamar punya kamar mandi sendiri dan teras yang menghadap ke luar.
          </p>
        </header>

        <div className={styles.grid}>
          <article className={`${styles.card} ${styles.feature}`} aria-labelledby="kamar-3-nama">
            <div className={styles.diptych}>
              <RevealImage
                src="/images/kamar-3-cendana.webp"
                alt="Kamar dengan tempat tidur besar berseprai putih, dinding kayu, dan pintu kaca menghadap taman hijau"
                sizes="(min-width: 1280px) 662px, (min-width: 1024px) 52vw, 100vw"
                zoom
              />
              <RevealImage
                src="/images/kamar-3-detail-jati.webp"
                alt="Detail daun pintu kayu jati berukir dengan gagang logam di tengah panel"
                sizes="(min-width: 1280px) 662px, (min-width: 1024px) 52vw, (min-width: 640px) 50vw, 100vw"
              />
            </div>
            <div className={styles.body}>
              <RoomDetails
                headingId="kamar-3-nama"
                number={3}
                name="Cendana"
                meta="34 m², tempat tidur king, teras menghadap kebun"
                description="Kamarnya di sayap timur, bekas ruang tamu keluarga. Jendela besar menghadap kebun dan tiga pohon cendana."
                price="Rp 1.850.000"
                status="Tersedia 12-16 Oktober"
              />
            </div>
          </article>

          <div className={styles.stack}>
            <article className={styles.card} aria-labelledby="kamar-7-nama">
              <RevealImage
                src="/images/kamar-7-jati.webp"
                alt="Kamar dengan tempat tidur bertirai kelambu dilihat dari celah jalusi kayu yang terbuka"
                sizes="(min-width: 1280px) 466px, (min-width: 1024px) 36vw, (min-width: 640px) 50vw, 100vw"
                zoom
              />
              <div className={styles.body}>
                <RoomDetails
                  headingId="kamar-7-nama"
                  number={7}
                  name="Jati"
                  meta="28 m², tempat tidur queen, jalusi menghadap kolam"
                  description="Di sisi kolam, dengan jalusi kayu yang bisa dibuka penuh. Pagi hari cahayanya masuk dari timur, sore dari barat."
                  price="Rp 1.450.000"
                  status="Tersedia 14-18 Oktober"
                />
              </div>
            </article>

            <article className={styles.card} aria-labelledby="kamar-11-nama">
              <RevealImage
                src="/images/kamar-11-loteng.webp"
                alt="Loteng dengan balok kayu jati, tempat tidur seprai putih, dan lantai kayu"
                sizes="(min-width: 1280px) 466px, (min-width: 1024px) 36vw, (min-width: 640px) 50vw, 100vw"
                zoom
              />
              <div className={styles.body}>
                <RoomDetails
                  headingId="kamar-11-nama"
                  number={11}
                  name="Loteng"
                  meta="42 m², tempat tidur king, dua jendela atap"
                  description="Bekas loteng penyimpanan, sekarang kamar paling luas di rumah ini. Dua jendela atap untuk melihat bintang, tirai tebal kalau ingin gelap total."
                  price="Rp 2.400.000"
                  status="Tersisa satu untuk 12-14 Oktober"
                />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
