import Header from "./components/Header";
import Hero from "./components/Hero";
import BentoAccordion from "./components/BentoAccordion";
import Stats from "./components/Stats";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import EntryLoader from "./components/EntryLoader";

export default function App() {
  return (
    <>
      <EntryLoader />
      <Header />
      <main>
        <Hero />
        <BentoAccordion />
        <Stats />
        <Pricing />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
