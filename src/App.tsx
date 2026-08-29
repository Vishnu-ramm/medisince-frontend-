import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Personas from "./components/Personas";
import AILayer from "./components/AILayer";
import ResourceMap from "./components/ResourceMap";
import BloodBank from "./components/BloodBank";
import DashboardPreview from "./components/DashboardPreview";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import { ThemeProvider } from "./lib/theme";

export default function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-bg text-ink">
        <ScrollProgress />
        <Nav />
        <main>
          <Hero />
          <Personas />
          <AILayer />
          <ResourceMap />
          <BloodBank />
          <DashboardPreview />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
