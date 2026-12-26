import { Github, Linkedin, Mail, MapPin, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { TypewriterAnimation } from "../components/ui/TypewriterAnimation";

const PROFILE = {
  name: "Nunzio Depetro",
  email: "nuccio99@hotmail.it",
  location: "Comiso (RG), Italy",
  github: "nucciode",
  linkedin: "nunziodepetro",
  logo: "./images/logo.png",
  bio: "Nato il 5 Febbraio 1999. Siciliano, domiciliato a Comiso (RG). Appassionato di tecnologia e sviluppo informatico, mi piace restare al passo con l'innovazione e arricchire quotidianamente il mio bagaglio di conoscenze.",
  avatar: "./images/profile.jpg",
};

const ROLES = [
  "Full-Stack Developer",
  "Front-End Developer",
  "Back-End Developer",
  "Software Engineer",
  "Database Developer",
];

const SECTIONS = [
  ["home", "Home"],
  ["about", "Carriera"],
  ["skills", "Competenze"],
  ["projects", "Progetti"],
  ["contact", "Contatti"],
];

const SKILLS = [
  ["Database", ["PostgreSQL", "MongoDB", "MySQL", "Opal", "SQL"]],
  ["Frontend", ["React", "JavaScript", "Tailwind CSS", "HTML", "CSS", "Angular", "Bootstrap", "SASS", "jQuery", "TypeScript", "Next.js", "Vite", "Redux", "Vue.js"]],
  ["Backend", ["Node.js", "Python", "JavaScript", "Express.js", "C++", "C", "C#", ".NET"]],
  ["Tools", ["Docker", "Git", "Linux", "PHPMyAdmin", "Visual Studio", "DevOps", "Kubernetes", "Postman", "Swagger", "Copilot"]],
];

const CAREER = [
  {
    title: "Laurea in Informatica",
    place: "Università degli Studi di Catania",
    period: "2025",
    text: "Laurea triennale in informatica, tesi: Deployment di un'infrastruttura DataSHIELD su cluster Kubernetes.",
  },
  {
    title: "Diploma scientifico",
    place: "Liceo scientifico Giosuè Carducci",
    period: "2018",
    text: "Diploma superiore presso il liceo scientifico Giosuè Carducci di Comiso.",
  },
];

const EXPERIENCE = [
  {
    title: "Stage - Junior Full Stack Developer",
    place: "Amastone",
    period: "Maggio - Luglio 2025",
    text: "Sviluppo di REST API e applicazioni web.",
  },
  {
    title: "Software Engineer",
    place: "Avvale S.P.A",
    period: "Settembre 2025 - Presente",
    text: "Sviluppo ed evoluzione di applicazioni web enterprise per importanti realtà aziendali, contribuendo alla progettazione e realizzazione di soluzioni software complesse e scalabili.",
    details: [
      ["Backend Development", "Progettazione e implementazione di logiche di business, servizi REST API e architetture backend utilizzando C#, .NET e ASP.NET Core."],
      ["Database Engineering", "Gestione e ottimizzazione di database relazionali, query SQL e strutture dati."],
      ["Frontend Development", "Sviluppo di applicazioni web e interfacce utente moderne e responsive con Angular."],
      ["DevOps & CI/CD", "Utilizzo di Azure DevOps per versionamento del codice, gestione dei workflow di sviluppo e automazione dei processi di build e deployment."],
      ["Software Engineering", "Manutenzione evolutiva, refactoring, debugging e ottimizzazione delle performance applicative."],
    ],
    conclusion: "Collaborazione con team multidisciplinari nello sviluppo e nell'integrazione di soluzioni software enterprise, garantendo qualità, manutenibilità e affidabilità del codice.",
},

];

const CUSTOM_PROJECTS = [
  {
    id: "remindme",
    name: "Reminder Bot",
    description: "Promemoria sincronizzati su più dispositivi attraverso notifiche Telegram.",
    language: "Python",
    html_url: "https://github.com/NuccioDe/ReminderBot",
  },
  {
    id: "comusirici",
    name: "Comu Si Rici",
    description: "Sito web per la generazione di frasi siciliane volutamente tradrotte in italiano errato.",
    language: "Html, CSS, JavaScript",
    html_url: "https://comusirici.it",
  },
];

const CONTACTS = [
  [Mail, "Email", PROFILE.email, `mailto:${PROFILE.email}`],
  [Linkedin, "LinkedIn", `@${PROFILE.linkedin}`, `https://linkedin.com/in/${PROFILE.linkedin}`],
  [Github, "GitHub", `@${PROFILE.github}`, `https://github.com/${PROFILE.github}`],
  [MapPin, "Località", PROFILE.location, "https://maps.app.goo.gl/Zzvr5pHw1oqjLwHx7"],
];

const external = (url) =>
  url.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

const Section = ({ id, title, children, muted = false }) => (
  <section id={id} className={`scroll-mt-20 px-6 py-16 md:py-24 ${muted ? "bg-[#f4f5f1]" : "bg-white"}`}>
    <div className="mx-auto max-w-6xl">
      <h2 className="mb-10 text-3xl font-semibold tracking-tight text-[#242a26] md:text-4xl">
        {title}
      </h2>
      {children}
    </div>
  </section>
);

const Timeline = ({ items }) => (
  <div className="space-y-8">
    {items.map((item) => (
      <article key={item.title} className="grid gap-1 border-l border-[#b8c1b8] pl-5">
        <p className="text-sm font-medium text-[#66806f]">{item.period}</p>
        <h3 className="text-xl font-semibold text-[#242a26]">{item.title}</h3>
        <p className="font-medium text-[#526158]">{item.place}</p>
        <p className="mt-2 leading-relaxed text-[#667069]">{item.text}</p>
        {item.details && (
          <ul className="mt-3 space-y-2 leading-relaxed text-[#667069]">
            {item.details.map(([label, description]) => (
              <li key={label}>
                <span className="font-semibold text-[#526158]">{label}:</span>{" "}
                {description}
              </li>
            ))}
          </ul>
        )}
        {item.conclusion && (
          <p className="mt-3 leading-relaxed text-[#667069]">{item.conclusion}</p>
        )}
      </article>
    ))}
  </div>
);

const Portfolio = () => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    fetch(`https://api.github.com/users/${PROFILE.github}/repos?sort=updated&per_page=6`)
      .then((response) => (response.ok ? response.json() : []))
      .then((data) => setRepos(
        data.filter((repo) =>
          !repo.fork && repo.name.toLowerCase() !== PROFILE.github.toLowerCase()
        )
      ))
      .catch((error) => console.error("Error fetching repositories:", error))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-40% 0px -50% 0px" }
    );

    SECTIONS.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const links = SECTIONS.map(([id, label]) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={() => setOpen(false)}
      className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
        active === id
          ? "bg-[#e6ebe4] text-[#3f5e4b]"
          : "text-[#667069] hover:text-[#242a26]"
      }`}
    >
      {label}
    </a>
  ));

  const projects = [...repos, ...CUSTOM_PROJECTS];

  return (
    <div className="min-h-screen bg-white text-[#242a26] antialiased">
      <style>{`
        html { scroll-behavior: smooth; }
        body { margin: 0; }
        a, button { -webkit-tap-highlight-color: transparent; }
        a:focus-visible, button:focus-visible { outline: 2px solid #66806f; outline-offset: 3px; }
        @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
      `}</style>

      <nav className="fixed inset-x-0 top-0 z-50 border-b border-[#e5e7e2] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#home" className="flex items-center gap-3 font-semibold">
            <img src={PROFILE.logo} alt="" width="32" height="32" className="h-8 w-8 rounded-full" />
            <span>{PROFILE.name}</span>
          </a>
          <div className="hidden items-center gap-1 md:flex">{links}</div>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-md p-2 text-[#667069] md:hidden"
            aria-label="Apri menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {open && (
          <div className="border-t border-[#e5e7e2] px-6 py-3 md:hidden">
            <div className="mx-auto flex max-w-6xl flex-col">{links}</div>
          </div>
        )}
      </nav>

      <header id="home" className="scroll-mt-20 px-6 pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_280px]">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-[#66806f]">
              Portfolio
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.02] tracking-tight md:text-7xl">
              {PROFILE.name}
            </h1>
            <p className="mt-5 min-h-8 text-xl text-[#66806f] md:text-2xl">
              <TypewriterAnimation texts={ROLES} speed={80} deleteSpeed={40} pauseDuration={1800} />
            </p>
            <p className="mt-6 max-w-2xl leading-7 text-[#667069]">{PROFILE.bio}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                [Mail, "Contattami", `mailto:${PROFILE.email}`],
                [Github, "GitHub", `https://github.com/${PROFILE.github}`],
                [Linkedin, "LinkedIn", `https://linkedin.com/in/${PROFILE.linkedin}`],
              ].map(([Icon, label, href]) => (
                <a
                  key={label}
                  href={href}
                  {...external(href)}
                  className="inline-flex items-center gap-2 rounded-md border border-[#dfe3dc] px-4 py-2.5 text-sm font-semibold text-[#526158] transition-colors hover:border-[#66806f] hover:bg-[#f4f5f1]"
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div className="order-first mx-auto h-44 w-44 overflow-hidden rounded-full sm:h-52 sm:w-52 md:order-last md:mx-0 md:h-72 md:w-72">
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              width="800"
              height="800"
              fetchPriority="high"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </header>

      <Section id="about" title="Carriera" muted>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.16em] text-[#66806f]">Formazione</h3>
            <Timeline items={CAREER} />
          </div>
          <div>
            <h3 className="mb-6 text-sm font-semibold uppercase tracking-[0.16em] text-[#66806f]">Esperienza</h3>
            <Timeline items={EXPERIENCE} />
          </div>
        </div>
      </Section>

      <Section id="skills" title="Competenze">
        <div className="divide-y divide-[#e5e7e2] border-y border-[#e5e7e2]">
          {SKILLS.map(([group, skills]) => (
            <div key={group} className="grid gap-4 py-6 md:grid-cols-[12rem_1fr]">
              <h3 className="font-semibold text-[#526158]">{group}</h3>
              <ul className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li key={skill} className="rounded-md bg-[#f4f5f1] px-3 py-1.5 text-sm text-[#667069]">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="projects" title="Progetti" muted>
        {loading ? (
          <p role="status" className="text-[#667069]">Caricamento progetti...</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <a
                key={project.id}
                href={project.html_url}
                {...external(project.html_url)}
                className="group flex min-h-56 flex-col rounded-lg border border-[#dfe3dc] bg-white p-6 transition-colors hover:border-[#66806f]"
              >
                <h3 className="text-xl font-semibold text-[#242a26]">{project.name}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-[#667069]">
                  {project.description || "Nessuna descrizione disponibile"}
                </p>
                <div className="mt-6 flex items-center justify-between text-sm font-medium text-[#526158]">
                  <span>{project.language || "Repository"}</span>
                  <span className="flex items-center gap-2">
                    <Github className="h-4 w-4" />
                    Codice
                  </span>
                </div>
              </a>
            ))}
          </div>
        )}
      </Section>

      <Section id="contact" title="Contatti">
        <div className="grid border-t border-[#e5e7e2] md:grid-cols-2">
          {CONTACTS.map(([Icon, title, value, href]) => (
            <a
              key={title}
              href={href}
              {...external(href)}
              className="flex items-start gap-4 border-b border-[#e5e7e2] py-6 md:px-6 md:first:pl-0"
            >
              <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#66806f]" />
              <span className="min-w-0">
                <span className="block font-semibold text-[#242a26]">{title}</span>
                <span className="mt-1 block break-words text-sm text-[#667069]">{value}</span>
              </span>
            </a>
          ))}
        </div>
      </Section>

      <footer className="border-t border-[#e5e7e2] px-6 py-8">
        <p className="mx-auto max-w-6xl text-sm text-[#667069]">
          © 2026 {PROFILE.name}
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;
