import Reveal from "./Reveal";

/* Eyebrow pill, then the title with its last words in the italic serif accent. */
export default function SectionHeader({ eyebrow, title, accent, description }) {
  return (
    <Reveal className="mb-12 max-w-2xl">
      <span className="pill">{eyebrow}</span>
      <h2 className="section-title">
        {title} {accent && <span className="accent-serif">{accent}</span>}
      </h2>
      {description && <p className="lede mt-4">{description}</p>}
    </Reveal>
  );
}
