import { motion } from "motion/react";
import { useEffect, useState } from "react";
import nightPngSrcset from "../../assets/hero-night.png?w=640;1280;1920&format=png&as=srcset";
import nightWebpSrcset from "../../assets/hero-night.png?w=640;1280;1920&format=webp&as=srcset";
import dayPngSrcset from "../../assets/hero-sky.png?w=640;1280;1920&format=png&as=srcset";
import dayWebpSrcset from "../../assets/hero-sky.png?w=640;1280;1920&format=webp&as=srcset";
import { useTheme } from "../../lib/theme";
import { StarField } from "../ui/StarField";

const maskStyle = {
  maskImage: "linear-gradient(to bottom, black 40%, transparent 100%)",
  WebkitMaskImage: "linear-gradient(to bottom, black 40%, transparent 100%)",
};

export function Hero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden">
      {/* Day image */}
      <picture
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ ...maskStyle, opacity: isDark ? 0 : 1 }}
      >
        <source srcSet={dayWebpSrcset} sizes="100vw" type="image/webp" />
        <img srcSet={dayPngSrcset} sizes="100vw" alt="" fetchPriority="high" className="h-full w-full object-cover" />
      </picture>

      {/* Night image */}
      <picture
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ ...maskStyle, opacity: isDark ? 1 : 0 }}
      >
        <source srcSet={nightWebpSrcset} sizes="100vw" type="image/webp" />
        <img srcSet={nightPngSrcset} sizes="100vw" alt="" className="h-full w-full object-cover" />
      </picture>

      {/* Twinkling stars — only visible in dark mode */}
      <StarField />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-6 pt-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center font-bold font-display text-5xl text-text tracking-tight sm:text-6xl lg:text-[5rem]"
        >
          Software worth waking up for.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-5 max-w-sm text-center text-lg text-text-secondary leading-relaxed"
        ></motion.p>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: scrolled ? 0 : 1 }}
        transition={scrolled ? { duration: 0.5 } : { delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 z-10"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="h-8 w-5 rounded-full border border-text/20"
        >
          <motion.div
            animate={{ y: [2, 10, 2] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            className="mx-auto mt-1.5 h-1.5 w-1 rounded-full bg-text/30"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
