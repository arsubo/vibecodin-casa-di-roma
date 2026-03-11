import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MenuPreview from "@/components/MenuPreview";
import OurStory from "@/components/OurStory";
import SeasonalSpecial from "@/components/SeasonalSpecial";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Reservations from "@/components/Reservations";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <MenuPreview />
        <OurStory />
        <SeasonalSpecial />
        <Gallery />
        <Testimonials />
        <Newsletter />
        <Reservations />
      </main>
      <Footer />
    </>
  );
}
