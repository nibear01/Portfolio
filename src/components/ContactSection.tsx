import { useState, type CSSProperties } from "react";
import { toast } from "sonner";

const EMAIL = "navedabrar80@gmail.com";

const field =
  "w-full rounded-md border border-ink/20 bg-night/50 px-4 text-[16px] text-ink placeholder:text-ink-3 transition-colors duration-150 focus:border-sodium focus:outline-none";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} <${form.email}>`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    toast.success("Opening your email app");
  };

  return (
    <section id="contact" className="relative isolate overflow-hidden bg-night">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: "radial-gradient(50% 60% at 20% 0%, hsl(40 12% 92% / 0.08), transparent 70%)" }}
      />
      <div className="mx-auto max-w-[1320px] px-6 py-24 lg:px-10 lg:py-32">
        <p data-reveal="up" className="type-statement max-w-[28ch] text-[26px] leading-[1.25] text-ink sm:text-[32px]">
          Hiring for full stack or test engineering? I graduate in January 2027 and I'm open to work.
        </p>

        <a
          href={`mailto:${EMAIL}`}
          data-reveal="up"
          style={{ "--d": "150ms" } as CSSProperties}
          className="type-block mt-10 block text-[13.5vw] text-ink transition-colors duration-150 hover:text-sodium sm:text-[9.5vw] lg:text-[min(9.2vw,128px)]"
        >
          navedabrar80
          <wbr />
          @gmail.com
        </a>

        <div className="mt-20 grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,2fr)] lg:gap-12">
          <ul className="space-y-1 text-[16px]">
            <li>
              <a
                href="https://www.linkedin.com/in/naved-abrar-nibir-852121300"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 decoration-2 underline-offset-[6px] hover:decoration-sodium"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://github.com/nibear01"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-ink underline decoration-ink/30 decoration-2 underline-offset-[6px] hover:decoration-sodium"
              >
                GitHub
              </a>
            </li>
            <li className="pt-3 text-ink-2">Dhaka, Bangladesh</li>
          </ul>

          <form onSubmit={handleSubmit} className="max-w-[720px]">
            <p className="text-[15px] text-ink-2">Or leave a message here. It opens your email app with it filled in.</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-[14px] font-semibold text-ink">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={`${field} h-12`}
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-[14px] font-semibold text-ink">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={`${field} h-12`}
                />
              </div>
            </div>
            <div className="mt-6">
              <label htmlFor="message" className="mb-2 block text-[14px] font-semibold text-ink">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className={`${field} resize-none py-3`}
                placeholder="The role, the team, or what you're building"
              />
            </div>
            <button
              type="submit"
              className="mt-6 inline-flex h-12 items-center rounded-md bg-ink px-6 text-[15px] font-semibold text-slab transition-colors duration-150 hover:bg-white"
            >
              Write the email
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
