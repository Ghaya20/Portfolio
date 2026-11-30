import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Terminal,
  ExternalLink,
  Sparkles,
} from "lucide-react";

const nav = ["Home", "About", "Projects", "Experience", "Toolkit", "Thoughts"];
const projects = [
  {
    name: "Employee Management System",
    type: "Full-stack · Ongoing",
    desc: "A Spring Boot application for managing employee records, with CRUD workflows and authentication in progress.",
    tags: [
      "Java",
      "Spring Boot",
      "MySQL",
      "Spring Security",
      "JWT",
      "React",
      "JavaScript",
      "Tailwind CSS",
    ],
    status: "In progress",
    repo: "https://github.com/Ghaya20/Employee-Management-System",
    number: "01",
  },
  {
    name: "Blog Website",
    type: "Full-stack · Personal project",
    desc: "A personal blogging platform focused on publishing and presenting written content through a clean web interface.",
    tags: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Node.JS",
      "Express.JS",
      "MongoDB",
    ],
    status: "Personal project",
    repo: "https://github.com/Ghaya20/blog",
    number: "02",
  },
  {
    name: "Mythree Cosmetics",
    type: "Frontend · Internship",
    desc: "Contributed to an e-commerce experience with home and product listing pages, wishlist interactions and supporting application modules.",
    tags: ["React", "Tailwind CSS", "JavaScript"],
    status: "Internship project",
    repo: "https://github.com/Ghaya20/skincare",
    number: "03",
  },
  {
    name: "Bank Management System",
    type: "Backend · Ongoing",
    desc: "A banking application built with REST APIs and a relational database. Project details can be expanded as the implementation progresses.",
    tags: ["Spring Boot", "MySQL", "REST API"],
    status: "In progress",
    number: "04",
  },
  {
    name: "Space Expenditure Website",
    type: "Frontend · Academic project",
    desc: "A website built to present and explore information related to space expenditure.",
    tags: ["HTML", "CSS", "JavaScript"],
    status: "Academic project",
    repo: "https://github.com/Ghaya20/Space",
    number: "05",
  },
];
const skills = [
  "JAVA",
  "SPRING BOOT",
  "REACT",
  "JAVASCRIPT",
  "NODE.JS",
  "EXPRESS",
  "MONGODB",
  "SQL",
  "PYTHON",
  "GIT",
  "REST APIs",
];
const experiences = [
  {
    date: "2024 · JUN — JUL",
    role: "Web Developer Intern",
    company: "Revamp Academy · Chennai",
    detail:
      "Worked on an e-commerce application, contributing to the home page, product listing and wishlist experience. Also gained exposure to backend endpoints, MongoDB integration, API testing and collaborative development.",
  },
  {
    date: "2022 — 2026",
    role: "B.Tech · Computer Science and Business Systems",
    company: "Sri Sairam Engineering College · Chennai",
    detail:
      "Built a foundation in programming, databases, software development and problem solving. CGPA: 7.87.",
  },
];
const tools = [
  "Cloudinary",
  "Prisma ORM",
  "Python",
  "Git & GitHub",
  "Postman",
  "IntelliJ IDEA",
  "VS Code",
  "MongoDB Shell",
  "MongoDB Compass",
];

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ob = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          ob.unobserve(el);
        }
      },
      { threshold: 0.12 },
    );
    ob.observe(el);
    return () => ob.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${shown ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}
function App() {
  const [active, setActive] = useState("Home"),
    [menuOpen, setMenuOpen] = useState(false),
    [filter, setFilter] = useState("All"),
    [selected, setSelected] = useState(null),
    [role, setRole] = useState(0);
  const roles = ["FULL-STACK DEVELOPER", "JAVA DEVELOPER", "PROBLEM SOLVER"];
  useEffect(() => {
    const id = setInterval(() => setRole((v) => (v + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const onScroll = () => {
      let cur = "Home";
      nav.forEach((n) => {
        const el = document.getElementById(n.toLowerCase());
        if (el && el.getBoundingClientRect().top < 170) cur = n;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const go = (n) => {
    document
      .getElementById(n.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };
  const visible =
    filter === "All"
      ? projects
      : projects.filter((p) =>
          p.type.toLowerCase().includes(filter.toLowerCase()),
        );
  const section = "mx-auto w-full max-w-[1600px] px-[7%] md:px-[10%]";
  const sectionPad = "py-20 md:py-28";
  const eyebrow = "font-mono text-[11px] tracking-[1.3px] text-lime";
  const head =
    "flex items-center justify-between gap-4 border-b border-[#34362b] pb-8";
  const muted = "text-[#77796d]";
  return (
    <>
      <header className="sticky top-0 z-40 flex h-[70px] items-center justify-between border-b border-white/[.07] bg-[#11120e]/90 px-[6%] backdrop-blur-xl">
        <button
          onClick={() => go("Home")}
          className="text-xl font-extrabold tracking-[-1.5px]"
        >
          GHAYA<span className="text-lime">.</span>
        </button>
        <nav
          className={`${menuOpen ? "flex" : "hidden"} absolute left-0 right-0 top-[70px] flex-col gap-5 border-b border-[#34362b] bg-[#171812] px-[7%] py-6 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
        >
          {nav.map((n) => (
            <button
              key={n}
              onClick={() => go(n)}
              className={`text-left text-xs transition-colors hover:text-lime ${active === n ? "text-lime" : "text-[#a9aa9e]"}`}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => go("Contact")}
            className="flex items-center gap-2 text-left text-xs text-lime md:hidden"
          >
            Let’s talk <ArrowUpRight size={15} />
          </button>
        </nav>
        <div className="flex items-center gap-4">
          <button
            onClick={() => go("Contact")}
            className="hidden items-center gap-3 rounded-sm border border-lime px-4 py-3 text-xs font-bold text-lime transition hover:bg-lime hover:text-[#11120e] md:flex"
          >
            Let’s talk <ArrowUpRight size={15} />
          </button>
          <button
            className="text-[#eee]"
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? (
              <X className="md:hidden" />
            ) : (
              <Menu className="md:hidden" />
            )}
          </button>
        </div>
      </header>

      <main>
        <section
          id="home"
          className={`${section} relative min-h-[650px] overflow-hidden pt-10 md:min-h-[700px]`}
        >
          <div className="flex items-center justify-between">
            <span className={eyebrow}>
              <i className="mr-2 inline-block h-2 w-2 rounded-full bg-lime shadow-[0_0_14px_#c7f36b]" />
              AVAILABLE FOR OPPORTUNITIES
            </span>
            <span className="font-mono text-[10px] tracking-widest text-[#77796d]">
              PORTFOLIO / 2026
            </span>
          </div>
          <div className="relative z-10 pt-24 md:pt-28">
            <p className="mb-4 font-mono text-[11px] tracking-widest text-[#929486]">
              HELLO, I’M
            </p>
            <h1 className="text-[clamp(54px,9vw,133px)] font-extrabold leading-[.88] tracking-[-.095em]">
              GHAYATHIRE
              <span className="text-transparent [-webkit-text-stroke:1px_#e8e9df]">
                LAKSHHME
              </span>
              <br />
              <span className="mt-2 inline-block">
                L <span className="text-lime">.</span>
              </span>
            </h1>
            <div className="mt-12 flex max-w-4xl flex-col justify-between gap-7 md:flex-row md:items-end">
              <div>
                <p className="mb-2 font-mono text-[11px] tracking-widest text-[#929486]">
                  I BUILD AS A
                </p>
                <div
                  key={role}
                  className="animate-[role-in_.5s_ease] text-base font-bold tracking-wider text-lime md:text-lg"
                >
                  {roles[role]}
                  <span className="animate-[blink_1s_steps(2)_infinite]">
                    _
                  </span>
                </div>
              </div>
              <p className="max-w-[310px] text-[13px] leading-7 text-[#a7a89d]">
                Turning ideas into thoughtful digital experiences — from
                polished interfaces to reliable backend systems.
              </p>
            </div>
            <button
              onClick={() => go("About")}
              className="mt-16 flex items-center gap-4 font-mono text-[11px] tracking-widest text-[#b9baaf]"
            >
              SCROLL TO EXPLORE{" "}
              <ArrowDown
                className="animate-[bob_1.8s_infinite] text-lime"
                size={16}
              />
            </button>
          </div>
          <div className="pointer-events-none absolute -bottom-24 right-[3%] text-[25rem] font-extrabold leading-none tracking-[-.12em] text-lime/[.035]">
            G<span className="text-lime/40">.</span>
          </div>
        </section>

        <section id="about" className={`${section} ${sectionPad}`}>
          <Reveal>
            <div className={head}>
              <span className={eyebrow}>01 / ABOUT</span>
              <span className="font-mono text-[10px] text-[#77796d]">
                A LITTLE INTRODUCTION
              </span>
            </div>
            <div className="grid gap-10 pt-12 md:grid-cols-2 md:gap-[9%]">
              <h2 className="text-4xl font-bold leading-[1.04] tracking-[-.07em] md:text-6xl">
                Curious by nature.
                <br />
                <span className={muted}>Developer by choice.</span>
              </h2>
              <div className="max-w-xl text-sm leading-8 text-[#a9aa9e]">
                <p className="mb-4">
                  I’m a computer science graduate and aspiring full-stack
                  developer who enjoys building useful products and
                  understanding how things work under the hood.
                </p>
                <p>
                  My foundation is in Java and backend development, while I also
                  enjoy creating clean, responsive interfaces with modern web
                  technologies. I’m continuously learning, experimenting and
                  improving through projects and problem solving.
                </p>
                <a
                  href="mailto:ghaya.laks.2004@gmail.com"
                  className="mt-7 inline-flex items-center gap-3 font-mono text-[11px] tracking-widest text-lime"
                >
                  LET’S CONNECT <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </Reveal>
        </section>

        <div className="overflow-hidden border-y border-[#34362b] bg-[#171812] py-6">
          <div className="flex w-max animate-[marquee_34s_linear_infinite]">
            {[...skills, ...skills].map((s, i) => (
              <span
                key={i}
                className="whitespace-nowrap px-7 font-mono text-xs tracking-widest text-[#c6c8b9]"
              >
                {s}
                <b className="pl-12 text-lime">✳</b>
              </span>
            ))}
          </div>
        </div>

        <section id="projects" className={`${section} ${sectionPad}`}>
          <Reveal>
            <div className={head}>
              <span className={eyebrow}>02 / SELECTED WORK</span>
              <span className="font-mono text-[10px] text-[#77796d]">
                THINGS I’VE BUILT
              </span>
            </div>
            <div className="grid items-end gap-8 pt-12 md:grid-cols-2 md:gap-[9%]">
              <h2 className="text-4xl font-bold leading-[1.04] tracking-[-.07em] md:text-6xl">
                Making ideas
                <br />
                <span className={muted}>work in the real world.</span>
              </h2>
              <p className="max-w-sm text-sm leading-7 text-[#a9aa9e]">
                A selection of academic, personal and internship work. Some
                projects are still evolving — I believe in showing the process,
                not just the finish line.
              </p>
            </div>
            <div className="my-10 flex flex-wrap gap-2">
              {["All", "Backend", "Frontend", "Full-stack"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-sm border px-4 py-2 text-[11px] transition ${filter === f ? "border-lime text-lime" : "border-[#34362b] text-[#999b8e] hover:border-lime hover:text-lime"}`}
                >
                  {f}
                </button>
              ))}
            </div>
            <div className="border-t border-[#34362b]">
              {visible.map((p) => (
                <button
                  key={p.name}
                  onClick={() => setSelected(p)}
                  className="group grid w-full grid-cols-[35px_1fr_25px] items-center gap-4 border-b border-[#34362b] px-2 py-6 text-left transition hover:bg-[#1a1c15] hover:pl-4 md:grid-cols-[60px_1.2fr_1fr_35px]"
                >
                  <span className="font-mono text-[11px] text-lime">
                    {p.number}
                  </span>
                  <span>
                    <strong className="block text-base tracking-tight md:text-lg">
                      {p.name}
                    </strong>
                    <small className="mt-1 block text-[11px] text-[#898b7e]">
                      {p.type}
                    </small>
                  </span>
                  <span className="hidden flex-wrap gap-1 md:flex">
                    {p.tags.slice(0, 3).map((t) => (
                      <i
                        key={t}
                        className="border border-[#393b30] px-2 py-1.5 font-mono text-[10px] not-italic text-[#a6a89b]"
                      >
                        {t}
                      </i>
                    ))}
                  </span>
                  <ArrowUpRight className="justify-self-end text-lime transition group-hover:-translate-y-1 group-hover:translate-x-1" />
                </button>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="experience" className={`${section} ${sectionPad}`}>
          <Reveal>
            <div className={head}>
              <span className={eyebrow}>03 / THE JOURNEY</span>
              <span className="font-mono text-[10px] text-[#77796d]">
                EXPERIENCE & EDUCATION
              </span>
            </div>
            <h2 className="pt-12 text-4xl font-bold leading-[1.04] tracking-[-.07em] md:text-6xl">
              Learning by
              <br />
              <span className={muted}>doing the work.</span>
            </h2>
            <div className="ml-2 mt-14 border-l border-[#45483a]">
              {experiences.map((e) => (
                <div
                  key={e.role}
                  className="relative grid gap-4 pb-12 pl-8 md:grid-cols-[180px_1fr] md:gap-9"
                >
                  <span className="absolute -left-[5px] top-1 h-[9px] w-[9px] rounded-full bg-lime shadow-[0_0_0_5px_rgba(199,243,107,.1)]" />
                  <span className="font-mono text-[10px] text-lime">
                    {e.date}
                  </span>
                  <div>
                    <h3 className="mb-2 text-xl font-bold">{e.role}</h3>
                    <p className="mb-3 text-xs text-[#b1b3a7]">{e.company}</p>
                    <p className="max-w-2xl text-[13px] leading-7 text-[#8f9185]">
                      {e.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section id="toolkit" className={`${section} ${sectionPad}`}>
          <Reveal>
            <div className={head}>
              <span className={eyebrow}>04 / TOOLKIT</span>
              <span className="font-mono text-[10px] text-[#77796d]">
                TECH I WORK WITH
              </span>
            </div>
            <div className="grid gap-9 pt-12 md:grid-cols-2">
              <h2 className="text-4xl font-bold leading-[1.04] tracking-[-.07em] md:text-6xl">
                Tools of
                <br />
                <span className={muted}>the trade.</span>
              </h2>
              <div className="flex flex-wrap content-start gap-2.5">
                {tools.map((t) => (
                  <span
                    key={t}
                    className="border border-[#3a3c31] px-4 py-3 text-xs text-[#d2d4c8] transition hover:-translate-y-1 hover:border-lime hover:text-lime"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-14 flex items-center gap-4 border-t border-[#34362b] pt-6 text-xs leading-6 text-[#96988b]">
              <Code2 className="shrink-0 text-lime" />
              <span>
                Focused on building strong fundamentals in data structures,
                object-oriented programming, APIs, databases and software
                development.
              </span>
            </div>
          </Reveal>
        </section>

        <section id="thoughts" className={`${section} ${sectionPad}`}>
          <Reveal>
            <div className={head}>
              <span className={eyebrow}>05 / THOUGHTS</span>
              <span className="font-mono text-[10px] text-[#77796d]">
                NOT JUST CODE
              </span>
            </div>
            <div className="mt-12 flex flex-col items-start justify-between gap-8 border border-[#303328] bg-[#1a1c15] p-8 md:flex-row md:items-center md:p-14">
              <div>
                <span className="font-mono text-[10px] tracking-widest text-lime">
                  SIDE PROJECT / WRITING
                </span>
                <h2 className="my-5 text-4xl font-bold leading-[1.04] tracking-[-.07em] md:text-6xl">
                  Ideas deserve
                  <br />a place to live.
                </h2>
                <p className="max-w-md text-sm leading-7 text-[#a9aa9e]">
                  I enjoy exploring ideas, documenting what I learn and building
                  beyond the classroom. My blog project is one way I’m putting
                  that into practice.
                </p>
              </div>
              <div className="flex h-28 w-28 shrink-0 flex-col items-center justify-center gap-3 rounded-full border border-[#464a38] font-mono text-[10px] tracking-widest text-lime">
                <Sparkles size={34} />
                CURIOUS
                <br />
                ALWAYS.
              </div>
            </div>
          </Reveal>
        </section>

        <section id="contact" className={`${section} pb-24 pt-20 md:pb-28`}>
          <Reveal>
            <div className={head}>
              <span className={eyebrow}>06 / CONTACT</span>
              <span className="font-mono text-[10px] text-[#77796d]">
                HAVE SOMETHING IN MIND?
              </span>
            </div>
            <p className="mb-5 mt-14 font-mono text-[11px] tracking-widest text-[#929486]">
              GOOD CONVERSATIONS START HERE.
            </p>
            <h2 className="text-[clamp(4rem,10vw,9rem)] font-extrabold leading-[.86] tracking-[-.09em]">
              Let’s make
              <br />
              <span className="text-transparent [-webkit-text-stroke:1px_#e8e9df]">
                something
              </span>
              <br />
              meaningful<span className="text-lime">.</span>
            </h2>
            <a
              href="mailto:ghaya.laks.2004@gmail.com"
              className="mt-12 inline-flex items-center gap-5 border-b border-[#6b8040] py-5 text-sm text-lime transition hover:gap-8 md:text-lg"
            >
              ghaya.laks.2004@gmail.com <ArrowUpRight />
            </a>
            <div className="mt-16 flex flex-wrap gap-7">
              {[
                ["GITHUB", "https://github.com/Ghaya20", Github],
                ["LINKEDIN", "https://www.linkedin.com/in/me/", Linkedin],
                ["LEETCODE", "https://leetcode.com/u/eKsao7qxgD/", Terminal],
              ].map(([label, url, Icon]) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-[#aeb0a4] transition hover:text-lime"
                >
                  <Icon size={17} />
                  {label}
                  <ExternalLink size={13} />
                </a>
              ))}
            </div>
          </Reveal>
        </section>
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-[#34362b] px-[7%] py-7 md:px-[10%]">
        <button
          onClick={() => go("Home")}
          className="text-xl font-extrabold tracking-[-1.5px]"
        >
          GHAYA<span className="text-lime">.</span>
        </button>
        <span className="font-mono text-[9px] tracking-widest text-[#6e7065]">
          DESIGNED & BUILT WITH CURIOSITY.
        </span>
        <span className="font-mono text-[9px] tracking-widest text-[#6e7065]">
          © 2026 GHAYATHIRELAKSHHME L
        </span>
      </footer>
      {selected && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-5 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg border border-[#454938] bg-[#1b1d16] p-9"
          >
            <button
              onClick={() => setSelected(null)}
              aria-label="Close"
              className="absolute right-4 top-4 text-[#ddd]"
            >
              <X />
            </button>
            <span className={eyebrow}>{selected.number} / PROJECT DETAILS</span>
            <h2 className="mb-4 mt-6 text-3xl font-bold tracking-tight">
              {selected.name}
            </h2>
            <p className="text-sm leading-7 text-[#a9aa9e]">{selected.desc}</p>
            <div className="my-6 flex flex-wrap gap-2">
              {selected.tags.map((t) => (
                <span
                  key={t}
                  className="border border-[#393b30] px-2 py-1.5 font-mono text-[10px] text-[#a6a89b]"
                >
                  {t}
                </span>
              ))}
            </div>
            <small className="font-mono text-[10px] text-lime">
              {selected.status}
            </small>

            {selected.repo && (
              <a
                href={selected.repo}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-lime transition hover:text-white"
              >
                <Github size={16} />
                VIEW SOURCE CODE
                <ExternalLink size={13} />
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}
export default App;
