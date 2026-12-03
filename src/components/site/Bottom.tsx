import { useState } from "react";
import { ExternalLink, FileText, HelpCircle, Mail, MapPin, MessageCircle, Phone, Wrench, X, Handshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { site, telLink, waLink } from "@/config/site";
import { nav } from "./Header";
import { Logo, SectionHead, WhatsAppIcon, openPartner, openQuote } from "./shared";

export function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`;
  const dirHref = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(site.mapsQuery)}`;
  const items = [
    { icon: MapPin, label: "Adresse", value: site.address, href: dirHref, ext: true },
    { icon: Phone, label: "Téléphone", value: site.phones.join(" / "), href: telLink(site.phones[0]) },
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.whatsappDisplay, href: waLink(), ext: true },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
  ];
  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHead eyebrow="Contact" title="Contactez AIR FROID SOLUTIONS" />
          <ul className="mt-10 divide-y rounded-xl border">
            {items.map((i) => (
              <li key={i.label}>
                <a href={i.href} target={i.ext ? "_blank" : undefined} rel={i.ext ? "noopener noreferrer" : undefined} className="flex items-start gap-4 p-5 transition-colors hover:bg-secondary">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md bg-secondary text-primary"><i.icon className="h-5 w-5" /></span>
                  <span><span className="block text-xs font-bold uppercase tracking-widest text-muted-foreground">{i.label}</span><span className="mt-1 block font-semibold text-night">{i.value}</span></span>
                </a>
              </li>
            ))}
          </ul>
          <Button asChild variant="outline" className="mt-6"><a href={dirHref} target="_blank" rel="noopener noreferrer"><ExternalLink />Itinéraire</a></Button>
        </div>
        <iframe title="Localisation AIR FROID SOLUTIONS à Casablanca" src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[420px] w-full rounded-xl border lg:h-full" />
      </div>
    </section>
  );
}

const legal = {
  mentions: { title: "Mentions légales", body: "Éditeur : AIR FROID SOLUTIONS — " + site.address + ". Contact : " + site.email + ". Les informations légales complètes (forme juridique, RC, ICE, directeur de publication, hébergeur) seront ajoutées après validation par l'entreprise." },
  privacy: { title: "Politique de confidentialité", body: "Les données transmises via les formulaires (nom, société, coordonnées, description du besoin) sont utilisées uniquement pour traiter votre demande. Pour toute demande d'accès, de rectification ou de suppression, écrivez à " + site.email + ". La politique complète, conforme à la loi 09-08, sera publiée après validation." },
  cookies: { title: "Gestion des cookies", body: "Ce site n'utilise pas de cookies publicitaires. La carte intégrée (Google Maps) peut déposer des cookies tiers lors de son affichage. Cette page sera complétée si des outils de mesure d'audience sont ajoutés." },
};

export function Footer() {
  const [doc, setDoc] = useState<keyof typeof legal | null>(null);
  return (
    <footer className="bg-night pb-28 pt-16 text-night-muted md:pb-12">
      <div className="container-x grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed">Solutions industrielles de réfrigération, de refroidissement et de traitement de l'air, à Casablanca et partout au Maroc.</p>
          <button onClick={openPartner} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-night-foreground hover:text-teal"><Handshake className="h-4 w-4" />Proposer un partenariat</button>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest !text-night-foreground">Navigation</h3>
          <ul className="mt-4 space-y-2 text-sm">{nav.map((n) => <li key={n.href}><a href={n.href} className="hover:text-night-foreground">{n.label}</a></li>)}</ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest !text-night-foreground">Solutions</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {[["Location", "Location"], ["Acquisition d'équipements", "Acquisition"], ["Installation", "Installation"], ["Maintenance", "Maintenance"], ["Conseil technique", "Conseil technique"]].map(([l, n]) => (
              <li key={l}><button onClick={() => openQuote({ need: n })} className="hover:text-night-foreground">{l}</button></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold uppercase tracking-widest !text-night-foreground">Coordonnées</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>{site.address}</li>
            <li><a href={telLink(site.phones[0])} className="hover:text-night-foreground">{site.phones.join(" / ")}</a></li>
            <li><a href={`mailto:${site.email}`} className="hover:text-night-foreground">{site.email}</a></li>
          </ul>
          {site.socials.length > 0 && <ul className="mt-4 flex gap-3 text-sm">{site.socials.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul>}
        </div>
      </div>
      <div className="container-x mt-14 flex flex-col gap-4 border-t border-night-border pt-6 text-xs md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} AIR FROID SOLUTIONS. Tous droits réservés.</p>
        <div className="flex flex-wrap gap-5">
          {(Object.keys(legal) as (keyof typeof legal)[]).map((k) => <button key={k} onClick={() => setDoc(k)} className="hover:text-night-foreground">{legal[k].title}</button>)}
        </div>
      </div>
      <Dialog open={!!doc} onOpenChange={(o) => !o && setDoc(null)}>
        <DialogContent>
          {doc && (<DialogHeader><DialogTitle className="font-display text-night">{legal[doc].title}</DialogTitle><DialogDescription className="pt-2 leading-relaxed">{legal[doc].body}</DialogDescription></DialogHeader>)}
        </DialogContent>
      </Dialog>
    </footer>
  );
}

// Live chat launcher. No agent is simulated; connect Crisp/Tidio/Intercom by loading their script
// and calling their open API from `openProvider` below. Until then, options route to real channels.
const openProvider: (() => void) | null = null;

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const go = (fn: () => void) => { setOpen(false); fn(); };
  const options = [
    { icon: FileText, label: "Demander un devis", run: () => openQuote() },
    { icon: HelpCircle, label: "Obtenir des informations", run: () => window.open(waLink("Bonjour, je souhaite obtenir des informations sur vos solutions."), "_blank", "noopener") },
    { icon: Wrench, label: "Maintenance et assistance", run: () => openQuote({ need: "Maintenance" }) },
    { icon: Handshake, label: "Proposer un partenariat", run: openPartner },
    { icon: MessageCircle, label: "Autre demande", run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
  ];
  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div role="dialog" aria-label="Assistance" className="w-[min(340px,calc(100vw-2.5rem))] overflow-hidden rounded-xl border bg-card shadow-lift animate-rise">
          <div className="flex items-center justify-between bg-night px-5 py-4">
            <div><p className="font-display font-bold text-night-foreground">AIR FROID SOLUTIONS</p><p className="text-xs text-night-muted">Choisissez une option ci-dessous</p></div>
            <button onClick={() => setOpen(false)} aria-label="Fermer" className="text-night-muted hover:text-night-foreground"><X className="h-5 w-5" /></button>
          </div>
          <div className="p-4">
            <p className="rounded-lg bg-secondary px-4 py-3 text-sm text-night">Bonjour 👋 Comment pouvons-nous vous aider ?</p>
            <ul className="mt-3 space-y-2">
              {options.map((o) => (
                <li key={o.label}><button onClick={() => go(o.run)} className="flex w-full items-center gap-3 rounded-lg border px-4 py-2.5 text-left text-sm font-medium text-night transition-colors hover:border-primary hover:text-primary"><o.icon className="h-4 w-4 text-primary" />{o.label}</button></li>
              ))}
            </ul>
            {openProvider && <Button className="mt-3 w-full" onClick={() => go(openProvider)}>Discuter en direct</Button>}
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label={open ? "Fermer l'assistance" : "Ouvrir l'assistance"} className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-lift transition-transform hover:scale-105">
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
