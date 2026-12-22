import type { CSSProperties } from "react";
import SectionHeading from "./SectionHeading";

const skills = [
  { group: "Languages", items: "JavaScript, TypeScript, Python, Java, C, SQL, HTML, CSS" },
  { group: "Frontend", items: "React, Next.js, Tailwind CSS, shadcn/ui, Material UI, i18next" },
  { group: "Backend", items: "Node.js, Express, REST APIs, JWT authentication, role-based access" },
  { group: "Databases", items: "PostgreSQL, MongoDB, MySQL, Drizzle ORM, Prisma, Mongoose" },
  { group: "Testing", items: "Playwright, Selenium, Pytest, Postman" },
  { group: "Tooling", items: "Docker, Turborepo, Git, GitHub Actions, Render" },
  { group: "Practice", items: "Responsive design, MVC, Agile and Scrum, pull request reviews, Figma" },
];

const AboutSection = () => {
  return (
    <SectionHeading id="about" title="About">
      <p data-reveal="up" className="type-statement max-w-[22ch] text-[34px] leading-[1.1] text-ink sm:text-[44px] lg:text-[52px]">
        I like the parts of a product that have to be right.
      </p>

      <div data-reveal="up" style={{ "--d": "120ms" } as CSSProperties} className="mt-12 grid gap-8 text-[17px] leading-[1.6] text-ink-2 lg:grid-cols-2 lg:gap-12">
        <p className="max-w-[60ch]">
          I'm a final-year Computer Science student at BRAC University. Most of what I've built is
          commerce or aid software for Bangladesh: Cash on Delivery and guest checkout, bKash and
          Nagad, Bangla next to English, and staff who each need their own slice of an admin panel.
        </p>
        <p className="max-w-[60ch]">
          I usually start on the foundation, like the monorepo, the schema, authentication and the
          shared components, so the rest of the team can build in parallel. Then I write the tests
          that keep it working.
        </p>
      </div>

      <dl className="mt-16 grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {skills.map((s, i) => (
          <div key={s.group} data-reveal="up" style={{ "--d": `${(i % 2) * 90}ms` } as CSSProperties}>
            <dt className="text-[15px] font-semibold text-ink">{s.group}</dt>
            <dd className="mt-2 max-w-[44ch] text-[15px] leading-[1.6] text-ink-2">{s.items}</dd>
          </div>
        ))}
      </dl>
    </SectionHeading>
  );
};

export default AboutSection;
