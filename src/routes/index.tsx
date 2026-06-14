import { createFileRoute } from "@tanstack/react-router";
import projectQuickchef from "@/assets/project-quickchef.jpg";
import p5_1 from "@/assets/slides/p5_1.jpg.asset.json";
import p5_2 from "@/assets/slides/p5_2.jpg.asset.json";
import p6_1 from "@/assets/slides/p6_1.jpg.asset.json";
import p6_3 from "@/assets/slides/p6_3.jpg.asset.json";
import p7_1 from "@/assets/slides/p7_1.jpg.asset.json";
import p7_2 from "@/assets/slides/p7_2.jpg.asset.json";
import p7_3 from "@/assets/slides/p7_3.jpg.asset.json";
import p8_1 from "@/assets/slides/p8_1.jpg.asset.json";
import p8_2 from "@/assets/slides/p8_2.jpg.asset.json";
import p8_3 from "@/assets/slides/p8_3.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jie Cheong — Development Portfolio" },
      {
        name: "description",
        content:
          "Development portfolio of Jie Cheong, Computer Science junior at UT Dallas focused on full-stack, backend, AI and ML.",
      },
      { property: "og:title", content: "Jie Cheong — Development Portfolio" },
      {
        property: "og:description",
        content:
          "Development portfolio of Jie Cheong, Computer Science junior at UT Dallas.",
      },
    ],
  }),
  component: Portfolio,
});

const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco";

const LOREM_SHORT =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam sed tempus dolor. Mauris accumsan turpis nulla, a ultricies felis iaculis ac. Ut ut tincidunt";

/* ---------- Shared chrome ---------- */

function PortfolioLabel({ tone = "dark" }: { tone?: "dark" | "mint" }) {
  const color = tone === "dark" ? "text-[var(--dark)]" : "text-[var(--mint)]";
  return (
    <span
      className={`${color} text-[11px] font-medium tracking-[0.45em]`}
      style={{
        writingMode: "vertical-rl",
        transform: "rotate(180deg)",
      }}
    >
      P O R T F O L I O
    </span>
  );
}

function ArrowIcon({
  className = "",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      stroke={color}
      strokeWidth="10"
      strokeLinecap="square"
    >
      <path d="M20 80 L80 20" />
      <path d="M30 20 L80 20 L80 70" />
    </svg>
  );
}

function MenuIcon({ className = "", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} stroke={color} strokeWidth="2" fill="none">
      <line x1="3" y1="7" x2="21" y2="7" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="17" x2="21" y2="17" />
    </svg>
  );
}

function SlideShell({
  tone,
  children,
  showMenu = false,
  bigArrow = false,
  smallMintArrow = false,
  faintArrow = false,
  smallDarkArrow = false,
}: {
  tone: "dark" | "light";
  children: React.ReactNode;
  showMenu?: boolean;
  bigArrow?: boolean;
  smallMintArrow?: boolean;
  faintArrow?: boolean;
  smallDarkArrow?: boolean;
}) {
  const bg = tone === "dark" ? "bg-[var(--dark)]" : "bg-[var(--light)]";
  const fg = tone === "dark" ? "text-[var(--mint)]" : "text-[var(--dark)]";
  return (
    <section
      className={`relative w-full ${bg} ${fg}`}
    >
      <div
        className="relative mx-auto w-full max-w-[1600px] px-6 md:px-12 py-10 md:py-14"
        style={{ minHeight: "min(100vh, calc(100vw * 9 / 16))" }}
      >
        {/* Vertical PORTFOLIO label */}
        <div className="absolute left-6 md:left-10 top-14 md:top-20">
          <PortfolioLabel tone={tone === "dark" ? "mint" : "dark"} />
        </div>
        {/* Left vertical rule */}
        <div
          className={`absolute left-[60px] md:left-[78px] top-[42%] bottom-10 w-px ${
            tone === "dark" ? "bg-[var(--mint)]/70" : "bg-[var(--dark)]/70"
          }`}
        />
        {/* Top-right icons */}
        {showMenu && (
          <MenuIcon
            className="absolute right-6 md:right-10 top-10 md:top-14 h-6 w-6 md:h-7 md:w-7"
            color={tone === "dark" ? "var(--mint)" : "var(--dark)"}
          />
        )}
        {bigArrow && (
          <ArrowIcon
            className="pointer-events-none absolute right-4 md:right-8 top-4 md:top-8 h-[260px] w-[260px] md:h-[360px] md:w-[360px] opacity-25"
            color={tone === "dark" ? "var(--mint)" : "var(--dark)"}
          />
        )}
        {smallMintArrow && (
          <ArrowIcon
            className="absolute right-8 md:right-14 top-8 md:top-12 h-14 w-14 md:h-20 md:w-20"
            color="var(--mint)"
          />
        )}
        {smallDarkArrow && (
          <ArrowIcon
            className="absolute right-8 md:right-14 top-8 md:top-12 h-14 w-14 md:h-20 md:w-20"
            color="var(--mint)"
          />
        )}
        {faintArrow && (
          <ArrowIcon
            className="absolute right-6 md:right-10 top-8 md:top-12 h-20 w-20 md:h-28 md:w-28 opacity-25"
            color={tone === "dark" ? "var(--mint)" : "var(--dark)"}
          />
        )}
        {/* Content */}
        <div className="relative h-full pl-12 md:pl-20">{children}</div>
      </div>
    </section>
  );
}

/* ---------- Slide 1 ---------- */
function Slide1() {
  return (
    <SlideShell tone="dark" showMenu bigArrow>
      <div className="flex h-full flex-col justify-between py-2 md:py-6">
        <div>
          <p className="text-[var(--mint)] text-base md:text-lg font-semibold">
            Jie Cheong
          </p>
          <h1 className="font-display mt-4 md:mt-6 text-[var(--mint)] font-black leading-[0.9] text-[8vw] lg:text-[130px]">
            DEVELOPMENT
            <br />
            PORTFOLIO
          </h1>
        </div>
        <div className="max-w-3xl space-y-4 pb-2 md:pb-4">
          <p className="text-[var(--mint)] text-base md:text-xl font-semibold">
            Junior at The University of Texas at Dallas, majoring in Computer Science
          </p>
          <p className="text-[var(--mint)] text-base md:text-xl font-semibold">
            Passionate in full-stack development with a focus on backend, AI and Machine Learning.
          </p>
        </div>
      </div>
    </SlideShell>
  );
}

/* ---------- Slide 2 — Software Skills (split bg) ---------- */
function Slide2() {
  const leftSkills = [
    { name: "Python", desc: "Backend services, scripting, ML workloads" },
    { name: "JavaScript / TypeScript", desc: "Typed full-stack development" },
    { name: "React", desc: "Component-driven UI with hooks and state" },
    { name: "Node.js / Express", desc: "REST APIs and server-side logic" },
    { name: "PostgreSQL / SQL", desc: "Relational schema design and queries" },
  ];
  const rightSkills = [
    { name: "JWT / bcrypt", desc: "Auth, sessions, and password hashing" },
    { name: "OpenAI API", desc: "LLM-powered features and prompt design" },
    { name: "Capacitor / Android", desc: "Web-to-native mobile deployment" },
    { name: "HTML / CSS", desc: "Accessible, responsive markup and layout" },
    { name: "Railway", desc: "Backend hosting and deployment pipelines" },
  ];
  return (
    <section className="relative w-full">
      <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-1 md:grid-cols-2">

        {/* Left light half */}
        <div className="relative bg-[var(--light)] px-10 md:px-16 py-10 md:py-14">
          <div className="absolute left-6 md:left-10 top-14 md:top-20">
            <PortfolioLabel tone="dark" />
          </div>
          <div className="absolute left-[60px] md:left-[78px] top-[40%] bottom-10 w-px bg-[var(--dark)]/70" />
          <div className="relative pl-12 md:pl-20 h-full flex flex-col">
            <h2 className="font-display text-[var(--dark)] font-black leading-[0.95] text-[8vw] md:text-[4.2vw] lg:text-[68px]">
              SOFTWARE
              <br />
              SKILLS
            </h2>
            <div className="mt-10 md:mt-14 space-y-5 md:space-y-7">
              {leftSkills.map((s) => (
                <div key={s.name}>
                  <p className="text-[var(--dark)] font-bold text-base md:text-xl">{s.name}</p>
                  <p className="text-[var(--dark)]/55 text-sm md:text-base mt-1">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Right dark half */}
        <div className="relative bg-[var(--dark)] px-10 md:px-16 py-10 md:py-14">
          <ArrowIcon
            className="absolute right-4 md:right-6 top-4 md:top-6 h-12 w-12 md:h-16 md:w-16"
            color="var(--mint)"
          />
          <div className="space-y-5 md:space-y-7 mt-16 md:mt-20 max-w-md">

            {rightSkills.map((s) => (
              <div key={s.name}>
                <p className="text-[var(--mint)] font-bold text-base md:text-xl">{s.name}</p>
                <p className="text-[var(--mint)]/55 text-sm md:text-base mt-1">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Slide 3 — Featured Projects: QuickChef ---------- */
function Slide3() {
  return (
    <SlideShell tone="light">
      <div className="grid h-full grid-cols-12 gap-6">
        <div className="col-span-7 flex flex-col">
          <h2 className="font-display text-[var(--dark)] font-black tracking-tight leading-[0.95] text-[5vw] md:text-[3.6vw] lg:text-[60px]">
            FEATURED PROJECTS
          </h2>
          <h3 className="font-display mt-12 md:mt-16 text-[var(--dark)] font-black leading-[0.95] text-[5vw] md:text-[3.6vw] lg:text-[58px]">
            01. QUICKCHEF
          </h3>
          <p className="mt-10 md:mt-14 max-w-md text-[var(--dark)]/55 text-sm md:text-base leading-relaxed text-justify">
            Full-stack AI cooking app built from scratch with React, Express, and PostgreSQL. Features JWT
            authentication, OpenAI-powered recipe generation, and Android deployment to the Google Play
            Store.
          </p>
          <div className="mt-auto flex items-end gap-6 pb-2">
            <ArrowIcon className="h-16 w-16 md:h-20 md:w-20" color="var(--mint)" />
            <span className="pb-2 text-[var(--dark)] text-sm md:text-base">More Information....</span>
          </div>
        </div>
        <div className="col-span-5 flex flex-col">
          <div className="border-l border-[var(--dark)]/70 pl-6 md:pl-10 h-full flex flex-col">
            <div className="aspect-[3/4] w-full max-h-[70%] overflow-hidden">
              <img src={projectQuickchef} alt="QuickChef" className="h-full w-full object-cover" />
            </div>
            <p className="mt-auto pt-6 text-right text-[var(--dark)] text-base md:text-lg font-medium leading-snug">
              Professional Growth Through
              <br />
              Continuous Learning
            </p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ---------- Slide 4 — Study Cast (dark) ---------- */
function Slide4() {
  return (
    <SlideShell tone="dark" faintArrow>
      <div className="flex h-full flex-col">
        <h2 className="font-display text-[var(--mint)] font-black leading-[0.95] text-[6vw] md:text-[4.2vw] lg:text-[72px]">
          02. STUDY CAST
        </h2>
        <div className="mt-auto grid grid-cols-2 gap-12 md:gap-20 pb-4 md:pb-10">
          {[
            "Learning skills from real workplace challenges",
            "Experience highlights career development",
          ].map((t) => (
            <div key={t}>
              <p className="text-[var(--mint)] text-lg md:text-2xl font-medium">{t}</p>
              <div className="my-4 h-px w-full bg-[var(--mint)]/60" />
              <p className="text-[var(--mint)]/50 text-sm md:text-base leading-relaxed text-justify">
                {LOREM}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
}

/* ---------- Slide 5 — Business Connect ---------- */
function Slide5() {
  return (
    <SlideShell tone="light" smallMintArrow>
      <div className="grid h-full grid-cols-12 gap-8">
        <div className="col-span-6 flex flex-col">
          <div className="space-y-8">
            <div>
              <p className="text-[var(--dark)] text-lg md:text-2xl font-medium">
                Inspiring designs through project one
              </p>
              <div className="mt-4 h-px w-full bg-[var(--dark)]/70" />
            </div>
            <div>
              <p className="text-[var(--dark)] text-lg md:text-2xl font-medium">
                Professional journey with project one
              </p>
              <div className="mt-4 h-px w-full bg-[var(--dark)]/70" />
            </div>
          </div>
          <p className="mt-10 max-w-md text-[var(--dark)]/55 text-sm md:text-base leading-relaxed text-justify">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
            laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
          </p>
          <p className="mt-8 text-[var(--dark)] text-sm md:text-base">More Information....</p>
        </div>
        <div className="col-span-6 flex flex-col justify-between">
          <div className="grid grid-cols-2 gap-3">
            <div className="aspect-square overflow-hidden">
              <img src={p5_1.url} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="aspect-square overflow-hidden">
              <img src={p5_2.url} alt="" className="h-full w-full object-cover" />
            </div>
          </div>
          <h3 className="font-display mt-8 text-[var(--dark)] font-black leading-[0.95] text-right text-[5vw] md:text-[3.6vw] lg:text-[60px]">
            03. BUSINESS
            <br />
            CONNECT
          </h3>
        </div>
      </div>
    </SlideShell>
  );
}

/* ---------- Slide 6 — PAIR ---------- */
function Slide6() {
  return (
    <SlideShell tone="light" showMenu>
      <div className="grid h-full grid-cols-12 gap-6">
        <div className="col-span-4 flex flex-col">
          <h3 className="font-display text-[var(--dark)] font-black text-[6vw] md:text-[4vw] lg:text-[64px]">
            +750K
          </h3>
          <p className="mt-6 max-w-xs text-[var(--dark)]/55 text-sm md:text-base leading-relaxed text-justify">
            {LOREM_SHORT}
          </p>
          <h3 className="font-display mt-auto text-[var(--dark)] font-black text-[5vw] md:text-[3.6vw] lg:text-[60px]">
            04. PAIR
          </h3>
        </div>
        <div className="col-span-4 flex flex-col justify-between">
          <div>
            <div className="aspect-square overflow-hidden">
              <img src={p6_1.url} alt="" className="h-full w-full object-cover" />
            </div>
            <p className="mt-4 text-[var(--dark)] text-base md:text-xl">Creative Growth</p>
          </div>
          <div className="mt-6">
            <div className="aspect-square overflow-hidden">
              <img src={p6_3.url} alt="" className="h-full w-full object-cover" />
            </div>
            <p className="mt-4 text-[var(--dark)] text-base md:text-xl">Design Journey</p>
          </div>
        </div>
        <div className="col-span-4 relative">
          <ArrowIcon
            className="absolute -left-12 top-4 h-14 w-14 md:h-20 md:w-20"
            color="var(--mint)"
          />
          <div className="aspect-[3/5] h-full max-h-[90%] overflow-hidden ml-auto w-[90%]">
            <img src={p6_3.url} alt="" className="h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

/* ---------- Slide 7 — Certifications ---------- */
function Slide7() {
  const items = [
    { n: "01", t: "Portfolio Projects and\nClient Success", img: p7_1.url },
    { n: "02", t: "Problem Solving in\nPortfolio Projects", img: p7_2.url },
    { n: "03", t: "Creative Solutions for\nClient Needs", img: p7_3.url },
  ];
  return (
    <SlideShell tone="dark" showMenu faintArrow>
      <div className="grid h-full grid-cols-12 gap-8">
        <div className="col-span-4 flex flex-col justify-between py-2">
          {items.map((it) => (
            <div key={it.n}>
              <p className="font-display text-[var(--mint)] font-black text-4xl md:text-5xl">{it.n}</p>
              <p className="mt-3 text-[var(--mint)] text-base md:text-xl whitespace-pre-line">{it.t}</p>
            </div>
          ))}
        </div>
        <div className="col-span-4 flex flex-col justify-between gap-4">
          {items.map((it) => (
            <div key={it.n} className="aspect-[4/3] overflow-hidden">
              <img src={it.img} alt="" className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
        <div className="col-span-4 flex flex-col">
          <h2 className="font-display text-[var(--mint)] font-black leading-[0.95] text-[6vw] md:text-[2.6vw] lg:text-[42px] mt-12">
            CERTIFICATIONS
          </h2>
          <div className="mt-6 h-px w-32 bg-[var(--mint)]/70" />
          <p className="mt-6 max-w-sm text-[var(--mint)]/55 text-sm md:text-base leading-relaxed text-justify">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
            labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco
            laboris nisi ut
          </p>
        </div>
      </div>
    </SlideShell>
  );
}

/* ---------- Slide 8 — Career Goals & Vision ---------- */
function Slide8() {
  return (
    <SlideShell tone="light" showMenu>
      <div className="grid h-full grid-cols-12 gap-6">
        <div className="col-span-7 flex flex-col">
          <div className="flex items-start gap-6">
            <div className="aspect-square w-40 md:w-52 shrink-0 overflow-hidden">
              <img src={p8_1.url} alt="" className="h-full w-full object-cover" />
            </div>
            <h2 className="font-display text-[var(--dark)] font-black leading-[0.95] text-[5vw] md:text-[3.6vw] lg:text-[60px] mt-4">
              CAREER GOALS
              <br />
              &amp; VISION
            </h2>
          </div>
          <div className="mt-10 grid grid-cols-12 gap-4">
            <h3 className="col-span-3 font-display text-[var(--dark)] font-black text-3xl md:text-5xl">
              2500+
            </h3>
            <p className="col-span-9 text-[var(--dark)]/55 text-sm md:text-base leading-relaxed text-justify">
              {LOREM_SHORT}
            </p>
          </div>
          <div className="mt-auto space-y-6 pb-2">
            <div>
              <p className="text-[var(--dark)] text-base md:text-xl font-medium">
                Defining Steps Toward Career Growth
              </p>
              <div className="mt-3 h-px w-full bg-[var(--dark)]/70" />
            </div>
            <div>
              <p className="text-[var(--dark)] text-base md:text-xl font-medium">
                Strategic Career Development Vision
              </p>
              <div className="mt-3 h-px w-full bg-[var(--dark)]/70" />
            </div>
          </div>
        </div>
        <div className="col-span-5 flex flex-col items-end justify-between">
          <div className="aspect-[4/3] w-[85%] overflow-hidden">
            <img src={p8_2.url} alt="" className="h-full w-full object-cover" />
          </div>
          <p className="mt-4 text-[var(--dark)] text-base md:text-xl">
            Vision Aligned with
            <br />
            Career Growth
          </p>
          <div className="aspect-[4/5] w-[55%] mt-6 overflow-hidden">
            <img src={p8_3.url} alt="" className="h-full w-full object-cover" />
          </div>
          <ArrowIcon className="mt-4 h-14 w-14 md:h-20 md:w-20" color="var(--mint)" />
        </div>
      </div>
    </SlideShell>
  );
}

/* ---------- Slide 9 — Get In Touch ---------- */
function Slide9() {
  return (
    <SlideShell tone="dark" showMenu faintArrow>
      <div className="flex h-full flex-col">
        <h2 className="font-display text-[var(--mint)] font-black leading-[0.9] text-[10vw] md:text-[8vw] lg:text-[140px]">
          GET IN TOUCH
        </h2>
        <p className="mt-12 max-w-2xl text-[var(--mint)]/55 text-sm md:text-base leading-relaxed text-justify">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore et dolore magna aliqua. Ut enim ad minim venia quis nostrud exercitation ullamco laboris
        </p>
        <div className="mt-auto flex items-center gap-6 pb-2">
          <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-[var(--mint)]/15">
            <svg viewBox="0 0 24 24" className="h-9 w-9 md:h-12 md:w-12 text-[var(--mint)]" fill="currentColor">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 22c0-4.4 3.6-8 8-8s8 3.6 8 8" />
            </svg>
          </div>
          <div>
            <p className="text-[var(--mint)] font-bold text-xl md:text-2xl tracking-wide">JIE CHEONG</p>
            <p className="text-[var(--light)]/90 text-base md:text-lg mt-1">software engineer</p>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

function Portfolio() {
  return (
    <main className="bg-[var(--dark)]">
      <Slide1 />
      <Slide2 />
      <Slide3 />
      <Slide4 />
      <Slide5 />
      <Slide6 />
      <Slide7 />
      <Slide8 />
      <Slide9 />
    </main>
  );
}
