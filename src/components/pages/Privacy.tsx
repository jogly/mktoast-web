import Markdown from "react-markdown";
import privacyMd from "../../content/privacy.md?raw";

export function Privacy() {
  return (
    <section className="px-6 pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="prose mx-auto max-w-narrow prose-hr:border-border prose-a:text-accent prose-headings:text-text prose-strong:text-text text-text-secondary">
        <Markdown>{privacyMd}</Markdown>
      </div>
    </section>
  );
}
