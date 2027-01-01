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
    meta: "Full-stack developer and team coordinator, with Hemel and Rafi. BRAC University, 2026",
    line: "One place for scholarships in Bangladesh. Organisations fund and choose students in need, and students apply in English or Bangla.",
    stack: "React, Node.js, Express, PostgreSQL, Leaflet, Google APIs",
    image: `${import.meta.env.BASE_URL}alokdaar.webp`,
    // XYZ format: what was achieved, how it is measured, how it was done
    points: [
      "Replaced hand-sorting with a fair ranking by merit, need and attendance that explains every score",
      "Stopped double-booked interviews with database locks, and automated the Google Meet invites",
      "Mapped all 64 districts to show where students still need funding",
      "Set up the codebase and secure sign-in that our team of three built on",
    ],
    proof: ["4 features owned", "270+ team tests", "English and Bangla"],
    links: [
      { href: "https://alokdaar.onrender.com", label: "Live app" },
      { href: "https://github.com/nibear01/project-alokdaar", label: "Source" },
    ],
  },
  {
    title: "AllMall",
    meta: "Solo project, July 2025 to July 2026",
    line: "An online store where shoppers can just ask, “where is my order?”",
    stack: "React, Node.js, Express, MongoDB, Google Gemini, Docker",
    image: `${import.meta.env.BASE_URL}allmall.png`,
    points: [
      "Built the whole store alone, from cart and checkout to order tracking and the admin dashboard",
      "Added a Gemini assistant that answers from each shopper's own cart, orders and live stock",
      "Protected accounts with rotating sign-in tokens and five levels of rate limits",
      "Made products easier to find with ranked search, filters and live results",
    ],
    proof: ["Solo build", "30+ REST endpoints", "Runs with one Docker command"],
    links: [
      { href: "https://allmall-frontend.onrender.com/", label: "Live store" },
      { href: "https://github.com/nibear01/CSE470-Project-AllMall", label: "Source" },
    ],
  },
  {
    title: "BoiBilash",
    meta: "Imranslab internship, team of six, 2025",
    line: "An online bookstore that also prints on demand, with portals for authors and publishers.",
    stack: "React, Tailwind CSS, Node.js, Express, MongoDB, Selenium",
    image: `${import.meta.env.BASE_URL}bookstore.png`,
    points: [
      "Led the frontend as top contributor on a team of six",
      "Built the full shopping journey, from sign-up to cart, order and dashboard",
      "Designed one admin panel for orders, printing, delivery and finance, with access for 10 staff roles",
      "Kept browsing fast across 5,000+ books with pagination and database indexes",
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
