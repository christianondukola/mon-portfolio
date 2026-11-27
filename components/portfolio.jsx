"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, AtSign, BriefcaseBusiness,
  Check, Code2, Download, ExternalLink, FileText, Github, Globe2, GraduationCap,
  Linkedin, Mail, Menu, Moon, Palette, Phone, Quote, Send, Sun, X, BookOpen,
  Sparkles, Layers3, Lightbulb, MapPin
} from "lucide-react";

const navItems = [
  ["À propos", "#apropos"], ["Compétences", "#competences"], ["Parcours", "#parcours"],
  ["Projets", "#projets"], ["Publications", "#publications"], ["Contact", "#contact"],
];

const skills = [
  { name: "Figma", level: "Avancé", width: "88%", category: "Design" },
  { name: "Microsoft PowerPoint", level: "Avancé", width: "88%", category: "Productivité" },
  { name: "Prompt engineering & IA", level: "Avancé", width: "84%", category: "Technologie" },
  { name: "Adobe Photoshop", level: "Intermédiaire", width: "65%", category: "Design" },
  { name: "Adobe InDesign", level: "Intermédiaire", width: "62%", category: "Design" },
  { name: "Microsoft Word", level: "Avancé", width: "86%", category: "Productivité" },
  { name: "Adobe Premiere Pro", level: "Amateur", width: "38%", category: "Création" },
  { name: "Microsoft Excel", level: "Amateur", width: "35%", category: "Productivité" },
  { name: "Vibecoding", level: "En apprentissage", width: "42%", category: "Technologie" },
];

const experiences = [
  { date: "2022 — 2023", title: "Fondateur — OneDesign", place: "Agence de communication visuelle", text: "Création et développement d'une agence privée spécialisée en communication visuelle.", type: "Entrepreneuriat" },
  { date: "2022 — 2023", title: "Infographe bénévole", place: "Initiative Citoyenne Congolaise (ICC)", text: "Contribution bénévole à la communication visuelle de l'initiative citoyenne à Kinshasa.", type: "Engagement" },
  { date: "2022", title: "Opérateur de saisie & infographe", place: "Imprimerie Okapi 3 — Kalamu, Kinshasa", text: "Travaux de saisie, de mise en page et de production graphique.", type: "Expérience" },
  { date: "2021", title: "Monteur vidéo pédagogique", place: "JsquareTech", text: "Participation à la réalisation de contenus vidéo à vocation pédagogique.", type: "Expérience" },
  { date: "2017 — 2021", title: "Apprenti informaticien", place: "Cyber Okapi — Masina, Kinshasa", text: "Initiation pratique à l'informatique, à la bureautique et aux travaux d'imprimerie.", type: "Formation pratique" },
];

const education = [
  { date: "2025 — 2028", title: "Licence en philosophie — parcours en cours", place: "Université Omnia Omnibus · Philosophie politique", note: "Formation en cours selon le CV fourni." },
  { date: "2020 — 2022", title: "Diplôme d'État", place: "Collège Sainte Famille · Pédagogie générale", note: "Mention : Satisfaction." },
  { date: "2016 — 2020", title: "Études secondaires et humanités", place: "Collège Bonsomi · Kinshasa", note: "" },
  { date: "2015 — 2016", title: "Certificat de fin d'études primaires", place: "École primaire 4 Bambous", note: "" },
  { date: "2010 — 2015", title: "Enseignement primaire", place: "Complexe scolaire Mère Marie Augustine · Mpasa 1", note: "" },
];

const projects = [
  { name: "Manaka", category: "Produit numérique", year: "Projet entrepreneurial", description: "Plateforme pensée comme un agenda des événements africains, destinée à rapprocher organisateurs et publics.", tags: ["SaaS", "Événementiel", "Produit"], status: "En développement", number: "01" },
  { name: "OneDesign", category: "Communication visuelle", year: "2022 — 2023", description: "Agence privée de communication visuelle créée pour proposer des solutions graphiques et de communication.", tags: ["Branding", "Design graphique"], status: "Expérience passée", number: "02" },
  { name: "Recherche en philosophie politique", category: "Recherche", year: "En cours", description: "Travaux de réflexion et de communication scientifique autour des institutions, du pouvoir et des questions politiques contemporaines.", tags: ["Philosophie", "Institutions", "Recherche"], status: "Recherche", number: "03" },
];

const publications = [
  { type: "Poésie", title: "Nous sommes les leaders de demain", detail: "Avec L. Kadima · Magazine Bwato, n°001/2018–2019 · 2018" },
  { type: "Poésie", title: "Pierre, laisse-toi tailler", detail: "Les Mots de nos Silences · Propédeutique · 2025" },
  { type: "Poésie", title: "La quête d'un avenir radieux", detail: "Les Mots de nos Silences · 2025" },
  { type: "Poésie", title: "Le bilan de l'âme perdue", detail: "Les Mots de nos Silences · 2025" },
  { type: "Poésie", title: "Ce vent qui emporte nos vies", detail: "Les Mots de nos Silences · 2025" },
  { type: "Poésie", title: "Nos cieux de jadis", detail: "Acrostiche · Les Mots de nos Silences · 2025" },
  { type: "Poésie", title: "Les enjeux du numérique", detail: "Au temps du numérique · Anthologie · Colline Inspirée · 2026" },
  { type: "Ouvrage annoncé", title: "Life code", detail: "Colline Inspirée, Kinshasa · 2027 · Sous presse selon le CV" },
  { type: "Ouvrage annoncé", title: "En route vers le jubilé d'Or", detail: "Cœur Immaculé de Marie, Kinshasa · 2027 · Sous presse selon le CV" },
  { type: "Ouvrage annoncé", title: "De l'institution forte à la force des institutions", detail: "EUE, Paris · 2028 · Sous presse selon le CV" },
  { type: "Article annoncé", title: "De l'institution forte à la force des institutions : lecture brève du Léviathan de Thomas Hobbes", detail: "Duc in altum, Kinshasa · 2029 · Annoncé sous presse dans le CV" },
];

function SectionLabel({ children, number }) {
  return <div className="eyebrow mb-6 flex items-center gap-3 text-lime"><span>{number}</span><span className="h-px w-9 bg-lime" />{children}</div>;
}

function Header({ dark, setDark }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-paper/85 backdrop-blur-xl dark:border-white/10 dark:bg-ink/85">
      <div className="container-wide flex h-[76px] items-center justify-between">
        <a href="#accueil" className="flex items-center gap-3" aria-label="Retour à l'accueil">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-lime text-sm font-black text-ink">CO</span>
          <span className="text-sm font-extrabold tracking-tight">CHRISTIAN<span className="text-lime">.</span></span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map(([label, href]) => <a key={href} href={href} className="text-xs font-semibold text-ink/65 transition hover:text-lime dark:text-white/65 dark:hover:text-lime">{label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => setDark(!dark)} className="grid h-10 w-10 place-items-center rounded-full border border-black/10 transition hover:border-lime dark:border-white/15" aria-label="Changer de thème">{dark ? <Sun size={17}/> : <Moon size={17}/>}</button>
          <a href="#contact" className="hidden rounded-full bg-ink px-5 py-3 text-xs font-bold text-white transition hover:bg-lime hover:text-ink dark:bg-lime dark:text-ink sm:inline-flex">Parlons ensemble <ArrowUpRight size={14} className="ml-2"/></a>
          <button onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center lg:hidden" aria-label="Ouvrir le menu">{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
      {open && <nav className="border-t border-black/10 px-6 py-5 dark:border-white/10 lg:hidden">{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="block py-3 text-sm font-semibold">{label}</a>)}</nav>}
    </header>
  );
}

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [filter, setFilter] = useState("Tous");
  const [pubFilter, setPubFilter] = useState("Tous");
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("co-theme");
    if (saved === "dark") setDark(true);
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("co-theme", dark ? "dark" : "light");
  }, [dark]);

  const shownProjects = useMemo(() => filter === "Tous" ? projects : projects.filter(p => p.category === filter), [filter]);
  const shownPubs = useMemo(() => pubFilter === "Tous" ? publications : publications.filter(p => p.type === pubFilter), [pubFilter]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("christianondukola@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { window.location.href = "mailto:christianondukola@gmail.com"; }
  };

  return (
    <main className="overflow-hidden">
      <div className="fixed left-0 top-0 z-[60] h-[3px] bg-lime" style={{ width: `${progress}%` }} />
      <Header dark={dark} setDark={setDark}/>

      <section id="accueil" className="relative flex min-h-[820px] items-center overflow-hidden pt-24">
        <div className="absolute inset-0 grid-pattern opacity-70"/>
        <div className="absolute -right-44 top-24 h-[650px] w-[650px] rounded-full bg-lime/15 blur-3xl"/>
        <div className="container-wide relative grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_.8fr]">
          <div className="reveal">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-lime/50 bg-lime/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[.15em]"><span className="h-2 w-2 animate-pulse rounded-full bg-lime"/> Portfolio personnel · Kinshasa, RDC</div>
            <p className="eyebrow mb-5 text-muted dark:text-white/50">Technologie · Design · Pensée</p>
            <h1 className="max-w-4xl text-[clamp(3.7rem,9vw,8.3rem)] font-black leading-[.83] tracking-[-.085em]">CHRISTIAN<br/><span className="text-lime">ONDUKOLA</span><br/><span className="text-outline">ASAKA.</span></h1>
            <p className="mt-9 max-w-xl text-lg leading-relaxed text-ink/65 dark:text-white/65">Je construis des expériences numériques et explore les idées qui façonnent nos sociétés. À la croisée du design, de la technologie et de la philosophie politique.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#projets" className="inline-flex items-center rounded-full bg-lime px-7 py-4 text-sm font-extrabold text-ink transition hover:-translate-y-1">Découvrir mon travail <ArrowUpRight size={17} className="ml-3"/></a>
              <a href="/CV-Christian-Ondukola.docx" className="inline-flex items-center rounded-full border border-ink/15 px-7 py-4 text-sm font-bold transition hover:border-lime dark:border-white/20"><Download size={16} className="mr-2"/> Télécharger mon CV</a>
            </div>
            <div className="mt-16 flex flex-wrap gap-x-9 gap-y-4 border-t border-ink/10 pt-7 dark:border-white/10">
              <div><p className="text-2xl font-black">03</p><p className="eyebrow mt-1 text-muted dark:text-white/45">Domaines d'intérêt</p></div>
              <div><p className="text-2xl font-black">2017<span className="text-lime">+</span></p><p className="eyebrow mt-1 text-muted dark:text-white/45">Premières expériences</p></div>
              <div><p className="text-2xl font-black">RDC</p><p className="eyebrow mt-1 text-muted dark:text-white/45">Basé à Kinshasa</p></div>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[430px] reveal [animation-delay:150ms]">
            <div className="absolute -inset-5 rounded-[2.5rem] border border-lime/40 rotate-6"/>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-ink p-8 text-white shadow-2xl">
              <div className="absolute right-[-60px] top-[-40px] h-72 w-72 rounded-full bg-lime"/>
              <div className="absolute bottom-[-100px] left-[-70px] h-72 w-72 rounded-full border-[45px] border-white/10"/>
              <div className="relative flex h-full flex-col justify-between">
                <div className="flex items-center justify-between"><span className="eyebrow text-white/55">Personal identity / 01</span><Sparkles className="text-lime"/></div>
                <div>
                  <div className="mb-6 grid h-24 w-24 place-items-center rounded-full border border-lime/60 bg-lime text-3xl font-black text-ink">COA</div>
                  <p className="eyebrow text-lime">Designer · Chercheur · Builder</p>
                  <h2 className="mt-4 text-5xl font-black leading-[.9] tracking-[-.07em]">IDEAS<br/>INTO<br/><span className="text-lime">IMPACT.</span></h2>
                </div>
                <div className="flex items-end justify-between border-t border-white/20 pt-5"><div><p className="text-sm font-bold">Christian Ondukola</p><p className="mt-1 text-xs text-white/50">Kinshasa, République démocratique du Congo</p></div><ArrowUpRight className="text-lime"/></div>
              </div>
            </div>
            <div className="absolute -bottom-7 -left-8 rounded-2xl border border-black/5 bg-white p-4 shadow-soft dark:border-white/10 dark:bg-[#1B211D]"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-lime/15 text-lime"><Lightbulb size={20}/></span><div><p className="text-xs font-extrabold">Curiosité permanente</p><p className="text-[10px] text-muted dark:text-white/50">Apprendre · Concevoir · Transmettre</p></div></div></div>
          </div>
        </div>
        <a href="#apropos" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-muted md:flex">Défiler <ArrowDown size={14}/></a>
      </section>

      <div className="overflow-hidden border-y border-black/5 bg-lime py-4 text-ink dark:border-white/10">
        <div className="marquee flex w-max gap-10 whitespace-nowrap text-sm font-black uppercase tracking-[.16em]">{Array.from({length: 2}).map((_,i)=><div key={i} className="flex gap-10">{["UX/UI DESIGN","SAAS & PRODUIT","INTELLIGENCE ARTIFICIELLE","PHILOSOPHIE POLITIQUE","RECHERCHE","CRÉATION"].map(x=><span key={x} className="flex items-center gap-10">{x}<span>✳</span></span>)}</div>)}</div>
      </div>

      <section id="apropos" className="section-space">
        <div className="container-wide grid gap-14 lg:grid-cols-[.75fr_1.25fr]">
          <div><SectionLabel number="01">À propos</SectionLabel><h2 className="section-title">Un esprit<br/>curieux.<br/><span className="text-lime">Un regard</span><br/>constructif.</h2></div>
          <div className="pt-2">
            <p className="text-2xl font-semibold leading-snug tracking-tight">« Je suis en quête de vérité, attaché à la cohésion et à la recherche de solutions aux questions contemporaines. »</p>
            <p className="mt-8 leading-8 text-ink/65 dark:text-white/65">Mon parcours se situe à la rencontre de plusieurs disciplines. Je m'intéresse à la manière dont les outils numériques peuvent répondre à des besoins concrets, particulièrement dans les contextes africains, tout en nourrissant une réflexion sur les institutions, le pouvoir et la vie en société.</p>
            <p className="mt-5 leading-8 text-ink/65 dark:text-white/65">Je développe une approche qui associe sens de l'analyse, créativité et volonté d'apprendre. Du design d'interfaces à l'exploration de produits SaaS, de la communication visuelle à la philosophie politique, je cherche à transformer les idées en contributions utiles.</p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[["01","Concevoir","Des expériences numériques claires et accessibles."],["02","Comprendre","Analyser les enjeux politiques et technologiques."],["03","Construire","Imaginer des produits utiles aux réalités locales."],["04","Partager","Communiquer, écrire et transmettre des idées."]].map(([n,t,d])=><div key={n} className="border-t border-ink/15 pt-4 dark:border-white/15"><span className="eyebrow text-lime">{n}</span><h3 className="mt-3 text-lg font-extrabold">{t}</h3><p className="mt-1 text-sm leading-6 text-muted dark:text-white/55">{d}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="competences" className="section-space bg-[#ECEFEA] dark:bg-[#171D19]">
        <div className="container-wide">
          <SectionLabel number="02">Compétences</SectionLabel>
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end"><h2 className="section-title">Des outils.<br/><span className="text-lime">Des idées.</span><br/>De la méthode.</h2><p className="max-w-sm text-sm leading-7 text-muted dark:text-white/55">Niveaux repris de mon CV. Ils reflètent une auto-évaluation et non une certification officielle.</p></div>
          <div className="grid gap-12 lg:grid-cols-2">
            <div className="space-y-7">{skills.slice(0,5).map(s=><div key={s.name}><div className="mb-3 flex items-center justify-between gap-4"><span className="text-sm font-bold">{s.name}</span><span className="text-xs text-muted dark:text-white/50">{s.level}</span></div><div className="h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/10"><div className="h-full rounded-full bg-lime" style={{width:s.width}}/></div></div>)}</div>
            <div className="space-y-7">{skills.slice(5).map(s=><div key={s.name}><div className="mb-3 flex items-center justify-between gap-4"><span className="text-sm font-bold">{s.name}</span><span className="text-xs text-muted dark:text-white/50">{s.level}</span></div><div className="h-2 overflow-hidden rounded-full bg-black/10 dark:bg-white/10"><div className="h-full rounded-full bg-lime" style={{width:s.width}}/></div></div>)}</div>
          </div>
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[["Langues","Lingala · Excellent","Français · Intermédiaire","Anglais & italien · Débutant"],["Méthodes","Travail en équipe","Adaptabilité","Gestion de projets"],["Communication","Communication scientifique","Gestion des tensions","Communication visuelle"],["Internet & numérique","Navigation internet · Excellent","Prompt IA · Avancé","Vibecoding · Amateur"]].map(([title,...items])=><div key={title} className="rounded-2xl border border-black/10 bg-white/70 p-6 dark:border-white/10 dark:bg-white/[.03]"><h3 className="mb-4 font-extrabold">{title}</h3>{items.map(x=><p key={x} className="border-t border-black/5 py-2 text-xs text-muted dark:border-white/10 dark:text-white/55">{x}</p>)}</div>)}
          </div>
        </div>
      </section>

      <section id="parcours" className="section-space">
        <div className="container-wide">
          <SectionLabel number="03">Parcours</SectionLabel>
          <h2 className="section-title mb-16">Apprendre.<br/><span className="text-lime">Expérimenter.</span><br/>Évoluer.</h2>
          <div className="grid gap-16 lg:grid-cols-2">
            <div><div className="mb-8 flex items-center gap-3"><BriefcaseBusiness className="text-lime"/><h3 className="text-xl font-extrabold">Expériences</h3></div><div className="space-y-0 border-l border-ink/15 dark:border-white/15">{experiences.map((e,i)=><div key={e.title} className="relative pb-9 pl-7"><span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-lime ring-4 ring-paper dark:ring-ink"/><p className="eyebrow text-lime">{e.date} · {e.type}</p><h4 className="mt-2 text-lg font-extrabold">{e.title}</h4><p className="mt-1 text-xs font-semibold text-muted dark:text-white/50">{e.place}</p><p className="mt-3 text-sm leading-6 text-ink/65 dark:text-white/60">{e.text}</p></div>)}</div></div>
            <div><div className="mb-8 flex items-center gap-3"><GraduationCap className="text-lime"/><h3 className="text-xl font-extrabold">Formation académique</h3></div><div className="space-y-0 border-l border-ink/15 dark:border-white/15">{education.map(e=><div key={e.title} className="relative pb-9 pl-7"><span className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-lime ring-4 ring-paper dark:ring-ink"/><p className="eyebrow text-lime">{e.date}</p><h4 className="mt-2 text-lg font-extrabold">{e.title}</h4><p className="mt-1 text-xs font-semibold text-muted dark:text-white/50">{e.place}</p>{e.note && <p className="mt-3 text-sm leading-6 text-ink/60 dark:text-white/55">{e.note}</p>}</div>)}</div>
              <div className="mt-3 rounded-2xl bg-lime/10 p-6"><p className="eyebrow text-lime">Formation complémentaire</p><p className="mt-3 text-sm leading-6">Initiation à l'informatique (2016–2017), apprentissage autodidacte de Photoshop et formation en prompt engineering IA (2022–2026). Formation HTML5/CSS3 suivie en ligne sur OpenClassrooms (2020).</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="projets" className="section-space bg-ink text-white">
        <div className="container-wide">
          <SectionLabel number="04">Projets & initiatives</SectionLabel>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"><h2 className="section-title">Faire passer<br/>les idées <span className="text-lime">au réel.</span></h2><p className="max-w-sm text-sm leading-7 text-white/55">Quelques expériences et axes de travail documentés dans mon parcours.</p></div>
          <div className="mb-8 flex flex-wrap gap-2">{["Tous",...new Set(projects.map(p=>p.category))].map(x=><button key={x} onClick={()=>setFilter(x)} className={`rounded-full px-4 py-2 text-xs font-bold transition ${filter===x?"bg-lime text-ink":"border border-white/20 text-white/65 hover:border-lime hover:text-lime"}`}>{x}</button>)}</div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {shownProjects.map(p=><article key={p.number} className="group flex min-h-[390px] flex-col rounded-3xl border border-white/15 bg-white/[.04] p-7 transition duration-300 hover:-translate-y-2 hover:border-lime/70 hover:bg-white/[.07]">
              <div className="flex items-start justify-between"><span className="eyebrow text-lime">{p.category}</span><span className="text-4xl font-black tracking-tighter text-white/15">{p.number}</span></div>
              <div className="my-auto py-12"><p className="mb-3 text-xs text-white/45">{p.year}</p><h3 className="text-3xl font-black tracking-tight">{p.name}</h3><p className="mt-4 text-sm leading-7 text-white/60">{p.description}</p></div>
              <div className="flex flex-wrap gap-2">{p.tags.map(t=><span key={t} className="rounded-full border border-white/15 px-3 py-1.5 text-[10px] text-white/60">{t}</span>)}</div>
              <p className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs font-bold text-lime">{p.status}<ArrowUpRight size={14} className="ml-auto transition group-hover:translate-x-1 group-hover:-translate-y-1"/></p>
            </article>)}
          </div>
        </div>
      </section>

      <section id="publications" className="section-space">
        <div className="container-wide">
          <SectionLabel number="05">Publications & écrits</SectionLabel>
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"><h2 className="section-title">Des mots pour<br/><span className="text-lime">penser le monde.</span></h2><p className="max-w-sm text-sm leading-7 text-muted dark:text-white/55">Poésies, contributions et ouvrages. Les titres annoncés pour les années à venir sont signalés comme tels.</p></div>
          <div className="mb-7 flex flex-wrap gap-2">{["Tous","Poésie","Ouvrage annoncé","Article annoncé"].map(x=><button key={x} onClick={()=>setPubFilter(x)} className={`rounded-full px-4 py-2 text-xs font-bold transition ${pubFilter===x?"bg-ink text-white dark:bg-lime dark:text-ink":"border border-ink/15 dark:border-white/15"}`}>{x}</button>)}</div>
          <div className="divide-y divide-black/10 dark:divide-white/10">{shownPubs.map((p,i)=><article key={p.title} className="group grid gap-3 py-6 md:grid-cols-[130px_1fr_32px] md:items-center"><span className="eyebrow text-lime">{p.type}</span><div><h3 className="text-lg font-extrabold transition group-hover:text-lime">{p.title}</h3><p className="mt-1 text-xs leading-6 text-muted dark:text-white/50">{p.detail}</p></div><span className="text-sm text-muted transition group-hover:translate-x-1 group-hover:text-lime"><ArrowUpRight size={18}/></span></article>)}</div>
        </div>
      </section>

      <section className="bg-[#ECEFEA] py-20 dark:bg-[#171D19]">
        <div className="container-wide grid gap-10 lg:grid-cols-[.7fr_1.3fr]">
          <div><SectionLabel number="06">Engagement & valeurs</SectionLabel><h2 className="text-4xl font-black leading-[.95] tracking-[-.06em]">La pensée<br/>au service<br/><span className="text-lime">de l'humain.</span></h2></div>
          <div><p className="text-lg leading-8 text-ink/70 dark:text-white/65">Mon cheminement personnel comprend également un engagement ecclésial et communautaire : service liturgique, animation de groupe et formation. Ces expériences ont nourri mon sens de la responsabilité, de l'écoute et du service.</p><div className="mt-8 grid gap-4 sm:grid-cols-2">{[["2012 — 2023","Membre actif du groupe Kizito Anuarite · Paroisse Cœur Immaculé de Marie"],["2016 — 2022","Servant de messe · Paroisse Cœur Immaculé de Marie"],["2023","Lecteur en lingala · Paroisse Cœur Immaculé de Marie"],["2023 — 2028","Formation propédeutique puis philosophie · Kinshasa"]].map(([d,t])=><div key={d} className="rounded-xl border border-black/10 bg-white/60 p-5 dark:border-white/10 dark:bg-white/[.03]"><p className="eyebrow text-lime">{d}</p><p className="mt-3 text-sm font-semibold leading-6">{t}</p></div>)}</div></div>
        </div>
      </section>

      <section id="contact" className="section-space relative overflow-hidden">
        <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-lime/15 blur-3xl"/>
        <div className="container-wide relative">
          <SectionLabel number="07">Contact</SectionLabel>
          <div className="grid gap-12 lg:grid-cols-[1.1fr_.9fr]">
            <div><h2 className="section-title">Une idée ?<br/>Un projet ?<br/><span className="text-lime">Écrivons.</span></h2><p className="mt-8 max-w-md leading-7 text-muted dark:text-white/55">Pour une collaboration, une opportunité professionnelle, un échange autour du design, de la technologie ou de la philosophie politique, tu peux me contacter.</p><button onClick={copyEmail} className="mt-9 inline-flex items-center gap-3 rounded-full bg-lime px-6 py-4 text-sm font-extrabold text-ink transition hover:-translate-y-1">{copied ? <Check size={17}/> : <Mail size={17}/>} {copied ? "Adresse copiée" : "christianondukola@gmail.com"} <ArrowUpRight size={16}/></button></div>
            <div className="space-y-0 rounded-3xl border border-ink/10 bg-white/60 p-7 dark:border-white/10 dark:bg-white/[.03]">
              <a href="mailto:christianondukola@gmail.com" className="flex items-center gap-4 border-b border-black/10 py-5 dark:border-white/10"><span className="grid h-11 w-11 place-items-center rounded-xl bg-lime/15 text-lime"><AtSign/></span><span><span className="eyebrow block text-muted dark:text-white/45">E-mail</span><span className="mt-1 block text-sm font-bold">christianondukola@gmail.com</span></span><ArrowUpRight className="ml-auto"/></a>
              <a href="tel:+243852111338" className="flex items-center gap-4 border-b border-black/10 py-5 dark:border-white/10"><span className="grid h-11 w-11 place-items-center rounded-xl bg-lime/15 text-lime"><Phone/></span><span><span className="eyebrow block text-muted dark:text-white/45">Téléphone</span><span className="mt-1 block text-sm font-bold">+243 852 111 338</span></span><ArrowUpRight className="ml-auto"/></a>
              <div className="flex items-center gap-4 border-b border-black/10 py-5 dark:border-white/10"><span className="grid h-11 w-11 place-items-center rounded-xl bg-lime/15 text-lime"><MapPin/></span><span><span className="eyebrow block text-muted dark:text-white/45">Localisation</span><span className="mt-1 block text-sm font-bold">Kinshasa, RDC</span></span></div>
              <a href="https://www.christianondukola.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 py-5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-lime/15 text-lime"><Globe2/></span><span><span className="eyebrow block text-muted dark:text-white/45">Site web</span><span className="mt-1 block text-sm font-bold">christianondukola.com</span></span><ArrowUpRight className="ml-auto"/></a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-ink py-9 text-white">
        <div className="container-wide flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <a href="#accueil" className="text-sm font-black tracking-tight">CHRISTIAN ONDUKOLA<span className="text-lime">.</span></a>
          <p className="text-xs text-white/45">© {new Date().getFullYear()} Christian Ondukola. Tous droits réservés.</p>
          <a href="#accueil" className="flex items-center gap-2 text-xs font-bold text-lime">Retour en haut <ArrowUpRight size={14}/></a>
        </div>
      </footer>
    </main>
  );
}
