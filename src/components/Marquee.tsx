const items = [
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "PostgreSQL",
  "MongoDB",
  "Tailwind CSS",
  "Selenium",
  "Pytest",
  "Leaflet",
  "Google APIs",
  "GitHub Actions",
];

/** A slow band of the stack, between the hero and the page. Pauses on hover. */
const Marquee = () => {
  const row = () => (
    <ul className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t} className="flex items-center">
          <span className="type-tall whitespace-nowrap px-6 text-2xl text-ink/70 sm:text-3xl">{t}</span>
          <span aria-hidden className="h-1.5 w-1.5 rotate-45 bg-sodium" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee overflow-hidden border-y border-ink/10 bg-night py-5">
      <p className="sr-only">Stack: {items.join(", ")}</p>
      <div className="marquee-track" aria-hidden>
        {row()}
        {row()}
      </div>
    </div>
  );
};

export default Marquee;
