import { createRootRoute, createRoute, createRouter, Outlet } from "@tanstack/react-router";
import { Footer } from "./components/layout/Footer";
import { Nav } from "./components/layout/Nav";
import { Privacy } from "./components/pages/Privacy";
import { About } from "./components/sections/About";
import { Hero } from "./components/sections/Hero";
import { Products } from "./components/sections/Products";
import { GrainOverlay } from "./components/ui/GrainOverlay";
import { ThemeProvider } from "./lib/theme";

const rootRoute = createRootRoute({
  component: () => (
    <ThemeProvider>
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
      <GrainOverlay />
    </ThemeProvider>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <>
      <Hero />
      <About />
      <Products />
    </>
  ),
});

const privacyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/privacy",
  component: Privacy,
});

const routeTree = rootRoute.addChildren([indexRoute, privacyRoute]);

export const router = createRouter({ routeTree, scrollRestoration: true });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
