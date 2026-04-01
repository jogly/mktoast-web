import { Github, MailIcon, Twitter } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const SOCIAL_LINKS = [
  // TODO: Replace with actual URLs
  { label: "GitHub", href: "https://github.com/jogly", icon: Github },
  { label: "X / Twitter", href: "https://x.com/traderjoeski", icon: Twitter },
];

export function Footer() {
  return (
    <footer id="contact" className="border-border border-t bg-surface-2">
      <div className="mx-auto max-w-content px-6 py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            <span className="font-mono font-semibold text-sm text-text uppercase tracking-widest">Make Toast</span>
            <p className="max-w-xs text-sm text-text-secondary leading-relaxed">Software worth waking up for.</p>
          </div>

          {/* Connect */}
          <div className="flex flex-col gap-3">
            <span className="font-mono text-text-muted text-xs uppercase tracking-widest">Connect</span>
            {/* TODO: Replace with actual email */}
            <a
              href="mailto:hello@mktoast.com"
              className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text"
            >
              <HugeiconsIcon icon={MailIcon} className="size-4" />
              hello@mktoast.com
            </a>
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-text-secondary transition-colors hover:text-text"
              >
                {link.icon && <HugeiconsIcon icon={link.icon} className="size-4" />}

                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-border border-t pt-8 sm:flex-row">
          <p className="font-mono text-text-muted text-xs">
            &copy; {new Date().getFullYear()} Make Toast LLC. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="/privacy"
              className="font-mono text-text-muted text-xs transition-colors hover:text-text-secondary"
            >
              Privacy
            </a>
          </div>
        </div>

        {/* Fun sign-off */}
        <p className="mt-8 text-center font-mono text-[10px] text-text-muted uppercase tracking-widest">
          Freshly toasted &middot; Come back anytime
        </p>
      </div>
    </footer>
  );
}
