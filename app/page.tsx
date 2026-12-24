import { Fasilitas } from "@/components/Fasilitas";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Location } from "@/components/Location";
import { Navbar } from "@/components/Navbar";
import { Rooms } from "@/components/Rooms";
import { Suasana } from "@/components/Suasana";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#konten">
        Lewati ke konten
      </a>

      <Navbar />

      <main id="konten">
        <Hero />
        <Suasana />
        <Rooms />
        <Fasilitas />
        <Location />
      </main>

      <Footer />
    </>
  );
}
