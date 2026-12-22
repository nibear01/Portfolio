import type { CSSProperties } from "react";
import SectionHeading from "./SectionHeading";
import Proof from "./Proof";

type Role = {
  year: string;
  company: string;
  title: string;
  when: string;
  project: string;
  stack: string;
  points: string[];
  proof?: string[];
  more?: { href: string; label: string };
  testTime?: boolean;
};

const roles: Role[] = [
  {
    year: "2026",
    company: "Lilac River Technologies",
    title: "Software Engineer, part-time",
    when: "July to August 2026, remote",
    project: "Zetaka, an e-commerce platform for baby products",
    stack: "Next.js, TypeScript, PostgreSQL, Drizzle ORM, Playwright",
    points: [
      "Started Zetaka and co-built it as one of its engineers: a 23-page storefront, a customer account area and an admin panel on a 45-endpoint REST API.",
      "Set up a Turborepo monorepo with shared packages for the Drizzle layer, a typed API client and shared types, so frontend and backend mismatches fail at compile time, not in production.",
      "Designed the catalogue and order model as a 12-table PostgreSQL schema with migrations, seed scripts and the product and order APIs, so the team had realistic data from day one.",
      "Built guest checkout, a persistent cart and order tracking for Cash on Delivery shoppers, plus admin sign-in, user management and order processing for staff.",
      "Built an isolated Playwright suite with page objects, smoke tests and a fast rerun mode that never touches developers' local data.",
    ],
    proof: ["23 pages", "45 endpoints", "12-table schema"],
    testTime: true,
  },
  {
    year: "2025",
    company: "Imranslab",
    title: "Software Engineer Intern",
    when: "September to December 2025, remote",
    project: "BoiBilash, a bookstore and print-on-demand platform",
    stack: "React, Tailwind CSS, Node.js, Express, MongoDB, Selenium",
    points: [
      "Top contributor on a team of six, leading the frontend and the admin panel.",
      "Also delivered email verification, phone-number sign-in and a wishlist end to end.",
    ],
    more: { href: "#projects", label: "See BoiBilash under Projects" },
  },
];

/** Zetaka's end-to-end test run before and after the isolated Playwright suite. */
const TestTime = () => {
  const rows = [
    { label: "Before", value: "1 min 36 s", seconds: 96, bar: "bg-ink/25" },
    { label: "After", value: "25 s", seconds: 25, bar: "bg-sodium" },
  ];
  return (
    <figure data-reveal="bars" className="mt-10 max-w-[560px] bg-night/60 p-6">
      <figcaption className="text-[15px] text-ink">
        End-to-end test run, about four times faster
      </figcaption>
      <div className="mt-5 space-y-3">
        {rows.map((r, i) => (
          <div key={r.label} className="grid grid-cols-[56px_1fr_80px] items-center gap-4 text-sm">
            <span className="text-ink-2">{r.label}</span>
            <div className="h-3 bg-ink/10">
              <div
                data-bar
                className={`h-3 ${r.bar}`}
                style={{ width: `${(r.seconds / 96) * 100}%`, "--d": `${200 + i * 250}ms` } as CSSProperties}
              />
            </div>
            <span className="text-right text-ink tabular-nums">{r.value}</span>
          </div>
        ))}
      </div>
    </figure>
  );
};

const ExperienceSection = () => {
  return (
    <SectionHeading id="experience" title="Work" tone="slab">
      <ol className="space-y-24">
        {roles.map((r) => (
          <li key={r.company} className="grid gap-6 lg:grid-cols-[160px_minmax(0,1fr)] lg:gap-10">
            <p data-reveal="year" className="type-block text-[72px] text-ink/25 lg:text-[88px]" aria-hidden>
              {r.year}
            </p>
            <div data-reveal="up">
              <h3 className="type-tall text-[32px] text-ink sm:text-[40px]">{r.company}</h3>
              <p className="mt-3 text-[17px] text-ink">{r.title}</p>
              <p className="text-[15px] text-ink-2">{r.when}</p>

              <p className="mt-8 text-[17px] font-medium text-ink">{r.project}</p>
              <p className="mt-1 text-[15px] text-ink-2">{r.stack}</p>

              <ul className="mt-6 max-w-[68ch] space-y-4 text-[16px] leading-[1.6] text-ink-2">
                {r.points.map((p) => (
                  <li key={p} className="border-l-2 border-ink/15 pl-4">
                    {p}
                  </li>
                ))}
              </ul>

              {r.testTime && <TestTime />}
              {r.proof && <Proof items={r.proof} className="mt-8" />}
              {r.more && (
                <a
                  href={r.more.href}
                  className="mt-6 inline-flex min-h-11 items-center text-[16px] font-semibold text-ink underline decoration-ink/30 decoration-2 underline-offset-[6px] transition-colors duration-150 hover:decoration-sodium"
                >
                  {r.more.label}
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
    </SectionHeading>
  );
};

export default ExperienceSection;
