import { Canting } from "./Canting";
import { RevealImage } from "./RevealImage";
import styles from "./Suasana.module.css";

const FACTS = [
  { value: "1930", label: "Tahun rumah berdiri", accent: false },
  { value: "12", label: "Kamar, semuanya punya teras sendiri", accent: true },
  { value: "40", label: "Pohon di halaman, termasuk tiga cendana", accent: false },
];

const DETAILS = [
  {
    key: "pintu",
    src: "/images/suasana-pintu-jati.webp",
    alt: "Pintu kayu jati dengan engsel kuningan tua dan cat putih yang mengelupas di tepi",
    caption: "Pintu jati nomor 7, engselnya masih asli",
    className: styles.photoDoor,
    sizes:
      "(min-width: 1280px) 270px, (min-width: 1024px) 24vw, (min-width: 640px) 34vw, 100vw",
  },
  {
    key: "kapur",
    src: "/images/suasana-kapur.webp",
    alt: "Dinding kapur putih kasar dengan bayangan jalusi jatuh miring",
    caption: "Kapur baru, campuran pasir dan batu apung",
    className: styles.photoWall,
    sizes:
      "(min-width: 1280px) 466px, (min-width: 1024px) 42vw, (min-width: 640px) 58vw, 100vw",
  },
  {
    key: "cendana",
    src: "/images/suasana-cendana.webp",
    alt: "Tiga batang pohon cendana tinggi di halaman berumput, cahaya sore dari samping",
    caption: "Tiga cendana di halaman belakang, ditanam 1974",
    className: styles.photoTrees,
    sizes:
      "(min-width: 1280px) 368px, (min-width: 1024px) 34vw, (min-width: 640px) 58vw, 100vw",
  },
];

export function Suasana() {
  return (
    <section id="suasana" className="section" aria-labelledby="suasana-title">
      <div className="container">
        <div className={styles.intro}>
          <div className={styles.copy}>
            <div className={styles.heading}>
              <h2 id="suasana-title" className={styles.title}>
                <span className={styles.titleLine}>Rumah 1930</span>{" "}
                <span className={styles.titleLine}>di Sanggingan</span>
              </h2>
              <Canting className={`canting ${styles.canting}`} />
            </div>

            <div className={styles.prose}>
              <p>
                Bangunan ini dulu rumah keluarga, didirikan 1930 di Sanggingan. Kami tidak
                merobohkannya. Empat belas pintu jati aslinya masih dipakai, beberapa di antaranya
                sudah tidak rata.
              </p>
              <p>
                Dinding lama diganti kapur baru dengan campuran yang sama, pasir dan batu apung.
                Lantainya batu paras yang tetap dingin sampai sore. Yang kami tambahkan hanya kamar
                mandi di tiap kamar dan satu dapur di belakang.
              </p>
            </div>
          </div>

          <figure className={styles.mainPhoto}>
            <RevealImage
              src="/images/suasana-rumah-1930.webp"
              alt="Jendela kayu jati di dinding kapur putih dengan bayangan jalusi jatuh miring"
              sizes="(min-width: 1280px) 564px, (min-width: 1024px) 50vw, (min-width: 640px) 46vw, 100vw"
              className={styles.mainImage}
            />
          </figure>
        </div>

        <dl className={styles.facts}>
          {FACTS.map((fact) => (
            <div key={fact.value} className={styles.fact}>
              <dt className={`${styles.factValue} ${fact.accent ? styles.factAccent : ""}`}>
                {fact.value}
              </dt>
              <dd className={styles.factLabel}>{fact.label}</dd>
            </div>
          ))}
        </dl>

        <ul className={styles.strip}>
          {DETAILS.map((detail) => (
            <li key={detail.key} className={styles.detail}>
              <figure className={styles.detailFigure}>
                <RevealImage
                  src={detail.src}
                  alt={detail.alt}
                  sizes={detail.sizes}
                  className={detail.className}
                />
                <figcaption className={styles.caption}>{detail.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <p className={styles.more}>
          <a href="#kamar" className={`link ${styles.moreLink}`}>
            Lihat semua kamar
          </a>
        </p>
      </div>
    </section>
  );
}
