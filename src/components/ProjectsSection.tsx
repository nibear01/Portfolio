import type { CSSProperties } from "react";
import { ExternalLink } from "lucide-react";
import Proof from "./Proof";

type Project = {
  title: string;
  meta: string;
  line: string;
  stack: string;
  image: string;
  points?: string[];
  proof?: string[];
  links: { href: string; label: string }[];
};

const projects: Project[] = [
  {
    title: "Alokdaar",
    meta: "Team project with Hemel and Rafi, BRAC University, Fall 2026",
    line: "A bilingual scholarship and donation platform where every taka paid to a student can be traced.",
    stack: "React, Node.js, Express, PostgreSQL, Leaflet, Google APIs",
    image: `${import.meta.env.BASE_URL}alokdaar.webp`,
    points: [
      "Set up the monorepo, database and authentication the team built on, with refresh tokens, email codes and role-based access",
      "Built applicant ranking with adjustable weights and a “why this rank?” breakdown, a waitlist that promotes the next student, and interviews booked with Google Meet",
      "Built a Leaflet map of Bangladesh with a district-to-upazila drill-down, and an analytics dashboard with PDF and CSV export",
      "Added ShurjoPay next to SSLCommerz, and a donation only counts once the gateway confirms it",
    ],
    proof: ["118 automated tests", "24 migrations", "English and Bangla"],
    links: [{ href: "https://alokdaar.onrender.com", label: "Live app" }],
  },
  {
    title: "AllMall",
    meta: "Solo project, July 2025 to July 2026",
    line: "A complete e-commerce store with a shopping assistant that answers from each shopper's own data.",
    stack: "React, Node.js, Express, MongoDB, Google Gemini, Docker",
    image: `${import.meta.env.BASE_URL}allmall.png`,
    points: [
      "Built cart, checkout, order tracking and an admin dashboard as the only developer, with a single-command multi-stage Docker setup",
      "Shoppers ask about their own cart, orders and stock in plain words, like “where is my order?”, and a Gemini assistant answers from their live data",
      "Closed common security gaps with rotating refresh tokens, bcrypt, XSS sanitising, security headers and five tiers of rate limits, such as 5 sign-ins per 15 minutes",
      "Replaced basic search with an indexed, relevance-ranked MongoDB text search, filters and a debounced live search box",
    ],
    proof: ["30+ REST endpoints", "5 data models"],
    links: [
      { href: "https://allmall-frontend.onrender.com/", label: "Live store" },
      { href: "https://github.com/nibear01/CSE470-Project-AllMall", label: "Source" },
    ],
  },
  {
    title: "BoiBilash",
    meta: "Imranslab internship, team of six, 2025",
    line: "A bookstore with print on demand, author and publisher portals and an admin panel for 10 staff roles.",
    stack: "React, Tailwind CSS, Node.js, Express, MongoDB, Selenium",
    image: `${import.meta.env.BASE_URL}bookstore.png`,
    points: [
      "Top contributor on a team of six: led the frontend design, planned features and merged the team's work through Git",
      "Built the full customer journey as responsive React pages, from sign-up and shop to cart, order summary and dashboard",
      "Designed the admin panel for orders, printing, delivery and finance, and replaced a single admin flag with multi-role access",
      "Kept browsing fast across 5,000+ books with server-side pagination and MongoDB indexes, and automated UI tests with Selenium and Pytest",
    ],
    proof: ["Top contributor of 6", "10 staff roles", "5,000+ books"],
    links: [
      { href: "https://book-store-project-n6il.onrender.com/", label: "Live store" },
      { href: "https://github.com/nibear01/book-store-project", label: "Source" },
    ],
  },
  {
    title: "Horizon Homes",
    meta: "Personal project",
    line: "A real estate marketplace for buying, renting and selling, with JWT sign-in, customer and admin roles and profile management.",
    stack: "React 19, Express 5, MongoDB, Tailwind CSS 4, Vite",
    image: `${import.meta.env.BASE_URL}housing.png`,
    links: [{ href: "https://github.com/nibear01/RealState-Website", label: "Source" }],
  },
];

const Shot = ({ src, alt }: { src: string; alt: string }) => (
  <div className="overflow-hidden rounded-[3px]">
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="block aspect-video w-full object-cover object-top grayscale-[35%] transition-[filter,transform] duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
    />
  </div>
);

const TextLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="inline-flex min-h-11 items-center gap-2 text-[16px] font-semibold text-ink underline decoration-ink/30 decoration-2 underline-offset-[6px] transition-colors duration-150 hover:decoration-sodium"
  >
    {children}
    <ExternalLink size={15} strokeWidth={2} aria-hidden />
  </a>
);

const ProjectsSection = () => {
  return (
    <section id="projects" className="concrete bg-concrete">
      <div className="mx-auto max-w-[1320px] space-y-24 px-6 py-20 lg:px-10 lg:py-28">
        {projects.map((p) => (
          <article key={p.title} className="group grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-12">
            <div>
              <h3 className="type-block text-[64px] text-ink sm:text-[80px]">
                <span data-reveal="mask">
                  <span>{p.title}</span>
                </span>
              </h3>
              <p data-reveal="up" className="mt-4 text-[15px] text-ink-2">{p.meta}</p>
            </div>
            <div data-reveal="up" style={{ "--d": "150ms" } as CSSProperties} className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:gap-10">
              <Shot src={p.image} alt={`${p.title} screenshot`} />
              <div>
                <p className="text-[17px] leading-[1.5] text-ink">{p.line}</p>
                <p className="mt-2 text-[14px] text-ink-2">{p.stack}</p>
                {p.points && (
                  <ul className="mt-6 space-y-4 text-[16px] leading-[1.6] text-ink-2">
                    {p.points.map((pt) => (
                      <li key={pt} className="border-l-2 border-ink/15 pl-4">
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
                {p.proof && <Proof items={p.proof} className="mt-6" />}
                {p.links.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-6">
                    {p.links.map((l) => (
                      <TextLink key={l.href} href={l.href}>
                        {l.label}
                      </TextLink>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </article>
        ))}

        <div className="grid lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-12">
          <span aria-hidden />
          <p>
            <TextLink href="https://github.com/nibear01">More on GitHub</TextLink>
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
