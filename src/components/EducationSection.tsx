import { ExternalLink } from "lucide-react";
import SectionHeading from "./SectionHeading";

const groups = [
  {
    group: "School and university",
    items: [
      {
        title: "BSc in Computer Science and Engineering",
        where: "BRAC University, Dhaka. Started in 2022, graduating in January 2027.",
        when: "2027",
      },
      {
        title: "Higher Secondary Certificate",
        where: "Adamjee Cantonment College, Dhaka. GPA 5.00",
        when: "2021",
      },
      {
        title: "Secondary School Certificate",
        where: "Adamjee Cantonment Public School, Dhaka. GPA 5.00",
        when: "2019",
      },
    ],
  },
  {
    group: "Hackathon",
    items: [
      {
        title: "NASA Space Apps Challenge 2025, PlantDex",
        where: "UI/UX design team member. Helped design a colour-coded Figma interface that makes NASA satellite data readable at a glance.",
        when: "2025",
      },
    ],
  },
  {
    group: "Certificates",
    items: [
      {
        title: "JavaScript Algorithms and Data Structures",
        where: "freeCodeCamp developer certification (Legacy V8), December 24, 2024. About 300 hours of work.",
        when: "2024",
        href: "https://www.freecodecamp.org/certification/nibear/javascript-algorithms-and-data-structures-v8",
      },
      {
        title: "Responsive Web Design",
        where: "freeCodeCamp developer certification (Legacy V8), September 14, 2024. About 300 hours of work.",
        when: "2024",
        href: "https://www.freecodecamp.org/certification/nibear/responsive-web-design",
      },
    ],
  },
];

type Item = { title: string; where: string; when: string; href?: string };

const EducationSection = () => {
  return (
    <SectionHeading id="education" title="Education">
      <div className="space-y-16">
        {groups.map((g) => (
          <div key={g.group}>
            <h3 className="text-[15px] font-semibold text-ink-2">{g.group}</h3>
            <ul className="mt-6 space-y-8">
              {(g.items as Item[]).map((i) => (
                <li key={i.title} data-reveal="up" className="grid grid-cols-[64px_minmax(0,1fr)] gap-6 sm:grid-cols-[96px_minmax(0,1fr)]">
                  <span className="type-tall pt-1 text-[24px] text-ink/40 tabular-nums sm:text-[28px]">{i.when}</span>
                  <div>
                    <p className="type-tall text-[26px] text-ink sm:text-[30px]">{i.title}</p>
                    <p className="mt-2 max-w-[60ch] text-[15px] leading-[1.6] text-ink-2">{i.where}</p>
                    {i.href && (
                      <a
                        href={i.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex min-h-11 items-center gap-2 text-[15px] font-semibold text-ink underline decoration-ink/30 decoration-2 underline-offset-[6px] transition-colors duration-150 hover:decoration-sodium"
                      >
                        Verify on freeCodeCamp
                        <ExternalLink size={14} strokeWidth={2} aria-hidden />
                      </a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SectionHeading>
  );
};

export default EducationSection;
