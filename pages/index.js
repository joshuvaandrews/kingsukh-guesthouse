import Header from "../components/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import Rooms from "../components/Rooms";
import Gallery from "../components/Gallery";
import Contact from "../components/Contact";
import Booking from "../components/Booking";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <Hero />
        <About />
        <Rooms />
        <Gallery />
        <Contact />
        <Booking />
      </main>
    </>
  );
}
