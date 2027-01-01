import SectionHeading from "./SectionHeading";

type Role = {
  year: string;
  company: string;
  title: string;
  when: string;
  project: string;
  stack: string;
  points: string[];
  more?: { href: string; label: string };
};

const roles: Role[] = [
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
