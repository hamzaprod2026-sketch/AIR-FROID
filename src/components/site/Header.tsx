import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site, telLink, waLink } from "@/config/site";
import { Logo, WhatsAppIcon, openQuote } from "./shared";

export const nav = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "À propos" },
  { href: "#solutions", label: "Solutions" },
  { href: "#secteurs", label: "Secteurs" },
  { href: "#expertise", label: "Expertise" },
  { href: "#references", label: "Références" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b bg-background/95 backdrop-blur transition-shadow ${scrolled ? "shadow-soft" : "border-transparent"}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-4">
        <a href="#accueil" aria-label="AIR FROID SOLUTIONS — accueil"><Logo /></a>
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Navigation principale">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={telLink(site.phones[0])} className="hidden items-center gap-2 text-sm font-semibold text-night lg:flex">
            <Phone className="h-4 w-4 text-primary" />{site.phones[0]}
          </a>
          <Button asChild variant="whatsapp" size="sm" className="hidden sm:inline-flex">
            <a href={waLink(site.whatsappHeaderMsg)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp</a>
          </Button>
          <Button size="sm" className="hidden md:inline-flex" onClick={() => openQuote()}>Demander un devis</Button>
          <button className="grid h-10 w-10 place-items-center rounded-md border xl:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t bg-background xl:hidden">
          <nav className="container-x flex flex-col py-3" aria-label="Navigation mobile">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="border-b py-3 font-medium last:border-0">{n.label}</a>
            ))}
            <div className="grid grid-cols-2 gap-2 py-3">
              <Button asChild variant="outline"><a href={telLink(site.phones[0])}><Phone className="h-4 w-4" />Appeler</a></Button>
              <Button asChild variant="whatsapp"><a href={waLink(site.whatsappHeaderMsg)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp</a></Button>
              <Button className="col-span-2" onClick={() => { setOpen(false); openQuote(); }}>Demander un devis</Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
