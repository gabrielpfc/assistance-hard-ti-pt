import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Solutions from "./components/Solutions";
import Presence from "./components/Presence";
import Stack from "./components/Stack";
import Process from "./components/Process";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Solutions />
        <Presence />
        <Stack />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}