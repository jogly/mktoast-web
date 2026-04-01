import { Moon02Icon, Sun03Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import clsx from "clsx";
import { easeInOut, motion } from "motion/react";
import { useState } from "react";

type ThemeToggleProps = {
  className?: string;
  theme: string;
  toggle: () => void;
};

export function ThemeToggle({ theme, toggle, className }: ThemeToggleProps) {
  const [rotation, setRotation] = useState(theme === "light" ? 180 : 0);

  function handleToggle() {
    setRotation((r) => r + 180);
    toggle();
  }

  return (
    <button
      onClick={handleToggle}
      aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
      className={clsx("relative h-8 w-8 overflow-hidden rounded-full transition-colors duration-1000", className)}
    >
      <motion.div
        className="absolute inset-0 grid h-[200%] grid-cols-1 place-items-center"
        animate={{ rotate: rotation }}
        transition={{ duration: 0.5, ease: easeInOut }}
        aria-hidden
      >
        <HugeiconsIcon icon={Sun03Icon} className="size-4" />
        <HugeiconsIcon icon={Moon02Icon} className="size-4 rotate-180" />
      </motion.div>
    </button>
  );
}
