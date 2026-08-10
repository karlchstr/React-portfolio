import NavPill from "./components/NavPill.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import Preloader from "./components/Preloader.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Process from "./components/Process.jsx";
import Work from "./components/Work.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="grain-overlay" />
      <Preloader />
      <CustomCursor />
      <NavPill />
      <main>
        <Hero />
        <About />
        <Process />
        <Work />
      </main>
      <Footer />
    </div>
  );
}
