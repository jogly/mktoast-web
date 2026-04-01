import { Footer } from "./components/layout/Footer";
import { Nav } from "./components/layout/Nav";
import { About } from "./components/sections/About";
import { Hero } from "./components/sections/Hero";
import { Products } from "./components/sections/Products";
import { GrainOverlay } from "./components/ui/GrainOverlay";
import { ThemeProvider } from "./lib/theme";

export function App() {
  return (
    <ThemeProvider>
      <Nav />
      <main>
        <Hero />
        <About />
        <Products />
      </main>
      <Footer />
      <GrainOverlay />
    </ThemeProvider>
  );
}
