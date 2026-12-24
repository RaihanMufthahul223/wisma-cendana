import { Canting } from "./Canting";
import styles from "./Fasilitas.module.css";

type Facility = {
  name: string;
  detail: string;
  value: string;
};

const INCLUDED: Facility[] = [
  {
    name: "Sarapan",
    detail: "Nasi campur, telur, buah potong, dan kopi Bali. Bisa di teras kamar atau di pendopo.",
    value: "07.00-10.00",
  },
  {
    name: "Kolam",
    detail: "Panjang 12 meter, kedalaman 1,4 meter. Handuk ada di sebelah kanan tangga.",
    value: "06.00-22.00",
  },
  {
    name: "Sepeda",
    detail: "Empat sepeda, dua ukuran. Ke Pasar Ubud sekitar 18 menit.",
    value: "Sepanjang hari",
  },
  {
    name: "Perpustakaan",
    detail:
      "Rak di ruang depan. Buku tentang Bali dan arsitektur, sisanya novel yang ditinggal tamu.",
    value: "Sepanjang hari",
  },
];

const BOOKABLE: Facility[] = [
  {
    name: "Pijat di kamar",
    detail: "Enam puluh menit, minyak kelapa dan kayu manis. Pesan sehari sebelumnya.",
    value: "Rp 250.000",
  },
  {
    name: "Antar jemput bandara",
    detail: "Bandara Ngurah Rai, 38 km, sekitar 75 menit. Mobil pendingin, satu kali jalan.",
    value: "Rp 350.000",
  },
];

type FacilityGroupProps = {
  id: string;
  title: string;
  items: Facility[];
  valueLabel: string;
};

function FacilityGroup({ id, title, items, valueLabel }: FacilityGroupProps) {
  return (
    <section className={styles.group} aria-labelledby={id}>
      <h3 id={id} className={styles.groupTitle}>
        {title}
      </h3>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.name} className={styles.row}>
            <span className={styles.name}>{item.name}</span>
            <p className={styles.detail}>{item.detail}</p>
            <span className={styles.value}>
              <span className="visually-hidden">{valueLabel}: </span>
              {item.value}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Fasilitas() {
  return (
    <section id="fasilitas" className="section" aria-labelledby="fasilitas-title">
      <div className="container">
        <header className={styles.header}>
          <div className={styles.heading}>
            <h2 id="fasilitas-title">Fasilitas</h2>
            <Canting className={`canting ${styles.canting}`} />
          </div>
          <p className={styles.subtitle}>
            Empat hal sudah termasuk. Dua bisa dipesan sebelum datang.
          </p>
        </header>

        <div className={styles.groups}>
          <FacilityGroup
            id="fasilitas-termasuk"
            title="Sudah termasuk"
            items={INCLUDED}
            valueLabel="Waktu"
          />
          <FacilityGroup
            id="fasilitas-pesan"
            title="Bisa dipesan"
            items={BOOKABLE}
            valueLabel="Harga"
          />
        </div>

        <p className={styles.note}>
          Resepsionis buka 07.00-22.00. Di luar jam itu, telepon tetap dijawab.
        </p>
      </div>
    </section>
  );
}
