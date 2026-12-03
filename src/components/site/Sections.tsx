import {
  ArrowRight, Building2, ClipboardList, Cog, Compass, Factory, FlaskConical, HardHat, MapPin, PenTool, ShieldCheck, Snowflake, Truck, Users, Warehouse, Wheat, Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { SectionHead, openQuote } from "./shared";
import hero from "@/assets/hero.jpg";
import about from "@/assets/about.jpg";
import expertise from "@/assets/expertise.jpg";
import sAgro from "@/assets/sector-agro.jpg";
import sInd from "@/assets/sector-industrie.jpg";
import sPharma from "@/assets/sector-pharma.jpg";
import sBtp from "@/assets/sector-btp.jpg";
import sLog from "@/assets/sector-logistique.jpg";

export function Hero() {
  return (
    <section id="accueil" className="relative isolate flex min-h-[88vh] items-center overflow-hidden bg-night">
      <img src={hero} alt="Installation de groupes de refroidissement industriels sur toiture" width={1920} height={1088} fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="container-x py-24">
        <div className="max-w-3xl">
          <p className="eyebrow animate-rise !text-teal">Expert en froid industriel au Maroc</p>
          <h1 className="animate-rise mt-5 text-4xl font-extrabold leading-[1.08] !text-night-foreground [animation-delay:80ms] sm:text-5xl lg:text-6xl">
            Des solutions de froid industriel à la hauteur de vos ambitions.
          </h1>
          <p className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-night-muted [animation-delay:160ms] md:text-xl">
            Location, acquisition, conception et maintenance de solutions de réfrigération, refroidissement et traitement de l'air pour les professionnels au Maroc.
          </p>
          <div className="animate-rise mt-9 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <Button size="lg" onClick={() => openQuote()}>Demander une étude de projet <ArrowRight /></Button>
            <Button size="lg" variant="glass" asChild><a href="#solutions">Découvrir nos solutions</a></Button>
          </div>
          <p className="animate-rise mt-10 flex items-center gap-2 text-sm text-night-muted [animation-delay:320ms]">
            <MapPin className="h-4 w-4 text-teal" /> Votre partenaire industriel à Casablanca et partout au Maroc.
          </p>
        </div>
      </div>
    </section>
  );
}

const statIcons = [ShieldCheck, Warehouse, MapPin, Users];
export function Stats() {
  return (
    <section aria-label="Chiffres clés" className="relative z-10 -mt-14">
      <div className="container-x">
        <div className="grid grid-cols-2 overflow-hidden rounded-xl border bg-card shadow-lift lg:grid-cols-4">
          {site.stats.map((s, i) => {
            const Icon = statIcons[i % 4] ?? ShieldCheck;
            return (
              <div key={s.label} className="flex items-center gap-4 border-b border-r p-5 md:p-7 lg:border-b-0 [&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:last:border-r-0">
                <Icon className="hidden h-8 w-8 shrink-0 text-primary sm:block" strokeWidth={1.5} />
                <div>
                  <p className="font-display text-2xl font-extrabold text-night md:text-3xl">{s.value}</p>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function About() {
  const points = ["Expérience", "Compétences techniques", "Qualité de service", "Disponibilité", "Innovation", "Performance énergétique", "Accompagnement personnalisé"];
  return (
    <section id="apropos" className="py-24 md:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow="À propos" title="Une expertise industrielle au service de votre performance" />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>AIR FROID SOLUTIONS est une entreprise marocaine spécialisée dans les solutions industrielles de réfrigération, de refroidissement et de traitement de l'air.</p>
            <p>Nous accompagnons les entreprises dans leurs projets de production de froid, de l'étude initiale à l'exploitation, avec une équipe technique expérimentée et des ateliers dédiés à Casablanca.</p>
          </div>
          <ul className="mt-8 flex flex-wrap gap-2">
            {points.map((p) => (
              <li key={p} className="rounded-full border bg-secondary px-3.5 py-1.5 text-sm font-medium text-night">{p}</li>
            ))}
          </ul>
          <Button size="lg" className="mt-9" onClick={() => openQuote()}>Discutons de votre projet <ArrowRight /></Button>
        </div>
        <div className="relative">
          <img src={about} alt="Technicien contrôlant les manomètres d'un compresseur frigorifique industriel" width={1024} height={1280} loading="lazy" className="aspect-[4/5] w-full rounded-xl object-cover shadow-lift" />
          <div className="absolute -bottom-6 -left-4 rounded-lg bg-night p-5 shadow-lift md:-left-8">
            <p className="font-display text-3xl font-extrabold text-night-foreground">{site.stats[0]?.value}</p>
            <p className="text-sm text-night-muted">{site.stats[0]?.label}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const solutions = [
  { icon: Snowflake, tag: "Location", need: "Location", title: "Location de solutions industrielles", desc: "Des équipements de refroidissement et de traitement d'air disponibles pour vos besoins temporaires ou de longue durée.", items: ["Groupes d'eau glacée", "Chambres froides mobiles", "Ventilation industrielle", "Air comprimé", "Humidification et déshumidification"], cta: "Étudier une solution de location" },
  { icon: Factory, tag: "Acquisition", need: "Acquisition", title: "Acquisition d'équipements", desc: "Des solutions de réfrigération et de refroidissement adaptées aux exigences de vos installations industrielles.", items: ["Chillers", "Groupes de condensation", "Fabriques de glace", "Tunnels de congélation", "Tours de refroidissement", "Centrales de traitement d'air"], cta: "Demander une offre d'équipement" },
  { icon: Wrench, tag: "Services sur mesure", need: "Conseil technique", title: "Ingénierie, installation et maintenance", desc: "Un accompagnement technique de l'étude initiale jusqu'à l'exploitation et la maintenance de vos installations.", items: ["Études et conception", "Installation et mise en service", "Maintenance préventive et curative", "Dépannage et assistance", "Rénovation d'équipements", "Conseil technique"], cta: "Présenter mon besoin technique" },
];

export function Solutions() {
  return (
    <section id="solutions" className="bg-secondary py-24 md:py-32">
      <div className="container-x">
        <SectionHead eyebrow="Nos solutions" title="Des solutions adaptées à chaque besoin industriel" intro="Louer, acquérir ou confier vos installations : nous construisons avec vous la réponse la plus adaptée à vos contraintes." />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {solutions.map((s) => (
            <article key={s.title} className="group flex flex-col rounded-xl border bg-card p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-gradient-tech text-primary-foreground"><s.icon className="h-6 w-6" /></span>
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{s.tag}</span>
              </div>
              <h3 className="mt-6 text-xl font-bold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.desc}</p>
              <ul className="mt-6 flex-1 space-y-2.5 border-t pt-6">
                {s.items.map((i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-night"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{i}</li>
                ))}
              </ul>
              <Button variant="outline" className="mt-8 w-full justify-between" onClick={() => openQuote({ need: s.need })}>{s.cta}<ArrowRight /></Button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const sectorCards = [
  { img: sAgro, icon: Wheat, name: "Agroalimentaire, agriculture et pêche", desc: "Conservation, transformation et maîtrise de la chaîne du froid.", alt: "Chambre froide d'une usine agroalimentaire" },
  { img: sInd, icon: Factory, name: "Industrie", desc: "Refroidissement des procédés et des équipements de production.", alt: "Hall de production industrielle avec tours de refroidissement" },
  { img: sPharma, icon: FlaskConical, name: "Chimie et pharmaceutique", desc: "Maîtrise des températures et traitement d'air des zones sensibles.", alt: "Salle blanche pharmaceutique avec gaines de traitement d'air" },
  { img: sBtp, icon: HardHat, name: "BTP", desc: "Besoins temporaires de refroidissement et de ventilation sur chantier.", alt: "Chantier équipé d'unités mobiles de refroidissement et ventilation" },
  { img: sLog, icon: Truck, name: "Logistique", desc: "Stockage frigorifique et continuité de la chaîne du froid.", alt: "Entrepôt logistique frigorifique à température négative" },
];

export function Sectors() {
  return (
    <section id="secteurs" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHead eyebrow="Domaines d'application" title="Une expertise au service de multiples industries" />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {sectorCards.map((s, i) => (
            <button
              key={s.name}
              onClick={() => openQuote({ sector: s.name })}
              className={`group relative isolate flex min-h-[320px] flex-col justify-end overflow-hidden rounded-xl text-left shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
            >
              <img src={s.img} alt={s.alt} width={1024} height={768} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/60 to-night/5" />
              <div className="p-6">
                <s.icon className="h-6 w-6 text-teal" />
                <h3 className="mt-3 text-xl font-bold !text-night-foreground">{s.name}</h3>
                <p className="mt-1.5 text-sm text-night-muted">{s.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-night-foreground">Demander un devis <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

const advantages = [
  { icon: Compass, title: "Bureau d'études et accompagnement technique", desc: "Analyse de vos contraintes et dimensionnement de la solution adaptée." },
  { icon: Cog, title: "Solutions adaptées aux contraintes industrielles", desc: "Des équipements choisis pour vos procédés, vos sites et vos exigences." },
  { icon: Building2, title: "Installation et mise en service", desc: "Des équipes techniques pour déployer et mettre en route vos installations." },
  { icon: Wrench, title: "Maintenance et continuité d'exploitation", desc: "Maintenance préventive et curative pour préserver la disponibilité de vos équipements." },
];

export function Expertise() {
  return (
    <section id="expertise" className="relative overflow-hidden bg-night py-24 md:py-32">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <SectionHead light eyebrow="Expertise" title="Bien plus qu'un fournisseur : un partenaire technique" />
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-night-border bg-night-border sm:grid-cols-2">
            {advantages.map((a) => (
              <div key={a.title} className="bg-night p-6">
                <a.icon className="h-7 w-7 text-teal" strokeWidth={1.5} />
                <h3 className="mt-4 text-lg font-bold !text-night-foreground">{a.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-night-muted">{a.desc}</p>
              </div>
            ))}
          </div>
          <Button size="lg" variant="accent" className="mt-10" onClick={() => openQuote({ need: "Conseil technique" })}>Parler à un expert <ArrowRight /></Button>
        </div>
        <img src={expertise} alt="Vannes et tuyauteries d'une installation frigorifique industrielle" width={1024} height={1280} loading="lazy" className="hidden aspect-[4/5] w-full rounded-xl object-cover lg:block" />
      </div>
    </section>
  );
}

const steps = [
  { icon: ClipboardList, title: "Analyse du besoin", desc: "Compréhension de vos contraintes techniques et opérationnelles." },
  { icon: PenTool, title: "Étude et proposition technique", desc: "Dimensionnement et proposition d'une solution adaptée." },
  { icon: Cog, title: "Installation et mise en service", desc: "Déploiement, raccordement et mise en route." },
  { icon: Wrench, title: "Maintenance et accompagnement", desc: "Suivi et maintenance de vos installations dans la durée." },
];

export function Method() {
  return (
    <section className="py-24 md:py-32">
      <div className="container-x">
        <SectionHead center eyebrow="Méthode" title="Un accompagnement à chaque étape de votre projet" />
        <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
          <div className="absolute left-[10%] right-[10%] top-7 hidden h-px bg-border md:block" aria-hidden />
          {steps.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <span className="relative mx-auto grid h-14 w-14 place-items-center rounded-full border bg-background text-primary shadow-soft"><s.icon className="h-6 w-6" /></span>
              <p className="mt-5 font-display text-sm font-bold text-accent">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 text-lg font-bold">{s.title}</h3>
              <p className="mx-auto mt-2 max-w-[240px] text-sm text-muted-foreground">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function References() {
  return (
    <section id="references" className="border-y bg-secondary py-24 md:py-28">
      <div className="container-x">
        <SectionHead center eyebrow="Références" title="La confiance des acteurs de l'industrie" intro="Quelques références citées dans notre brochure officielle." />
        {site.showReferences && (
          // Text placeholders — swap for validated official logos once usage rights are confirmed.
          <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-4">
            {site.references.map((r) => (
              <li key={r} className="grid h-24 place-items-center bg-card px-4 text-center font-display text-base font-bold tracking-tight text-night/70">{r}</li>
            ))}
          </ul>
        )}
        {site.projects.length > 0 && (
          <div className="mt-20">
            <h3 className="text-2xl font-bold">Nos réalisations</h3>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {site.projects.map((p) => (
                <article key={p.title} className="overflow-hidden rounded-xl border bg-card">
                  <img src={p.image} alt={p.title} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                  <div className="p-5"><p className="eyebrow">{p.sector}</p><h4 className="mt-2 font-bold">{p.title}</h4><p className="mt-2 text-sm text-muted-foreground">{p.description}</p></div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="py-20">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-tech px-8 py-14 md:px-14">
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-40" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold !text-primary-foreground md:text-4xl">Un projet de refroidissement industriel ?</h2>
              <p className="mt-3 text-lg text-primary-foreground/85">Nos équipes vous accompagnent dans le choix d'une solution adaptée à vos besoins techniques et opérationnels.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" variant="outline" className="border-transparent" onClick={() => openQuote()}>Obtenir une proposition personnalisée</Button>
              <Button size="lg" variant="glass" asChild><a href="#contact">Contacter notre équipe</a></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
