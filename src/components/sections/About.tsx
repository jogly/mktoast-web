import josephProfile from "../../assets/joseph.png?w=64;128;256&format=png&as=srcset";
import josephProfileWebp from "../../assets/joseph.png?w=64;128;256&format=webp&as=srcset";
import josephSleepingProfile from "../../assets/joseph-sleeping.png?w=64;128;256&format=png&as=srcset";
import josephSleepingProfileWebp from "../../assets/joseph-sleeping.png?w=64;128;256&format=webp&as=srcset";
import { useTheme } from "../../lib/theme";
import { FadeIn } from "../ui/FadeIn";
import { Tooltip } from "../ui/Tooltip";

export function About() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  return (
    <section id="about" className="px-6 py-16">
      <div className="container mx-auto flex max-w-narrow flex-col items-start gap-4">
        <FadeIn>
          <span className="font-mono text-accent text-xs uppercase tracking-widest">Founder</span>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="relative mt-4 flex items-center gap-4 sm:gap-5 md:gap-6">
            <div className="relative size-12 shrink-0 sm:size-16 md:size-28">
              <picture
                className="absolute inset-0 size-full"
                style={{
                  opacity: isDark ? 1 : 0,
                  filter: isDark ? "brightness(0.78) saturate(0.5) sepia(0.25) hue-rotate(190deg)" : "none",
                  transition: "opacity 1s ease, filter 1s ease, box-shadow 1s ease",
                }}
              >
                <source
                  srcSet={josephSleepingProfileWebp}
                  sizes="(min-width: 768px) 112px, (min-width: 640px) 64px, 48px"
                  type="image/webp"
                />
                <img
                  srcSet={josephSleepingProfile}
                  sizes="(min-width: 768px) 112px, (min-width: 640px) 64px, 48px"
                  alt="doodle of founder Joseph Gilley sleeping"
                  className="size-full select-none rounded-full object-cover shadow-lg ring-1 ring-accent/20"
                />
              </picture>
              <picture
                className="absolute inset-0 size-full"
                style={{
                  opacity: isDark ? 0 : 1,
                  transition: "opacity 1s ease, box-shadow 1s ease",
                }}
              >
                <source
                  srcSet={josephProfileWebp}
                  sizes="(min-width: 768px) 112px, (min-width: 640px) 64px, 48px"
                  type="image/webp"
                />
                <img
                  srcSet={josephProfile}
                  sizes="(min-width: 768px) 112px, (min-width: 640px) 64px, 48px"
                  alt="doodle of founder Joseph Gilley"
                  className="size-full select-none rounded-full object-cover shadow-lg ring-1 ring-accent/20"
                />
              </picture>
            </div>
            <div className="flex flex-col justify-start gap-2">
              <h2 className="font-display font-semibold text-3xl lg:text-4xl">Joseph Gilley</h2>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.2}>
          <div className="mt-8 flex flex-col gap-6 text-base text-text-secondary leading-relaxed">
            <p>
              <Tooltip content={"Obviously, it isn't anymore."}>
                <code className="text-accent underline decoration-dotted underline-offset-4">maketoast</code>
              </Tooltip>{" "}
              was my family&rsquo;s password to our 1 PC in the 90s. It has a story that&rsquo;s really only interesting
              to my family. The important part is it evokes the feeling of{" "}
              <span className="font-medium text-accent">joy</span> and{" "}
              <span className="font-medium text-accent">eagerness</span> that I felt as a kid when I sat down at the
              computer. I want to create software that captures that same feeling — software worth waking up for.
            </p>
            <p></p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
