import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { CheckCircle2, Loader2, Mail, Phone } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { needTypes, partnershipTypes, sectors, site, telLink, waLink } from "@/config/site";
import { partnerSchema, quoteSchema, type LeadResult } from "@/lib/leads";
import { submitLead } from "@/lib/leads.functions";
import { SectionHead, WhatsAppIcon, type Prefill } from "./shared";

const inputCls = "mt-1.5 w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-[15px] text-night outline-none transition focus:border-primary focus:ring-2 focus:ring-ring/25 aria-[invalid=true]:border-destructive";

function Field({ label, name, required, error, children }: { label: string; name: string; required?: boolean; error?: string | undefined; children: ReactNode }) {
  return (
    <label className="block text-sm font-semibold text-night" htmlFor={name}>
      {label}{required && <span className="text-destructive"> *</span>}
      {children}
      {error && <span className="mt-1 block text-xs font-medium text-destructive">{error}</span>}
    </label>
  );
}

type Status = { state: "idle" | "loading" | "success" } | { state: "error"; result: Extract<LeadResult, { ok: false }> };

function useLeadForm(kind: "quote" | "partner") {
  const send = useServerFn(submitLead);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const schema = kind === "quote" ? quoteSchema : partnerSchema;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const raw = Object.fromEntries(new FormData(form)) as Record<string, unknown>;
    raw["consent"] = raw["consent"] === "on";
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs);
      return;
    }
    setErrors({});
    setStatus({ state: "loading" });
    try {
      const res = await send({ data: { kind, data: parsed.data } });
      if (res.ok) { setStatus({ state: "success" }); form.reset(); }
      else setStatus({ state: "error", result: res });
    } catch {
      setStatus({ state: "error", result: { ok: false, reason: "failed", message: "L'envoi a échoué. Veuillez réessayer ou nous appeler." } });
    }
  }
  return { errors, status, setStatus, onSubmit };
}

function Fallback({ message }: { message: string }) {
  return (
    <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm">
      <p className="font-semibold text-night">{message}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button asChild size="sm" variant="whatsapp"><a href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />WhatsApp</a></Button>
        <Button asChild size="sm" variant="outline"><a href={telLink(site.phones[0])}><Phone />{site.phones[0]}</a></Button>
        <Button asChild size="sm" variant="outline"><a href={`mailto:${site.email}`}><Mail />{site.email}</a></Button>
      </div>
    </div>
  );
}

function Success({ onReset }: { onReset: () => void }) {
  return (
    <div role="status" className="flex flex-col items-center rounded-xl border bg-secondary p-10 text-center">
      <CheckCircle2 className="h-12 w-12 text-accent" />
      <h3 className="mt-4 text-xl font-bold">Demande bien reçue</h3>
      <p className="mt-2 max-w-sm text-muted-foreground">Merci, votre demande nous a été transmise. Notre équipe reviendra vers vous.</p>
      <Button variant="outline" className="mt-6" onClick={onReset}>Envoyer une autre demande</Button>
    </div>
  );
}

const Honeypot = () => (
  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />
);

function Consent({ error }: { error?: string | undefined }) {
  return (
    <label className="flex items-start gap-3 text-sm text-muted-foreground">
      <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 accent-primary" aria-invalid={!!error} />
      <span>J'accepte que mes données soient utilisées par AIR FROID SOLUTIONS pour traiter ma demande. <span className="text-destructive">*</span>
        {error && <span className="block text-xs font-medium text-destructive">{error}</span>}</span>
    </label>
  );
}

export function QuoteSection() {
  const { errors, status, setStatus, onSubmit } = useLeadForm("quote");
  const [prefill, setPrefill] = useState<Prefill & { key: number }>({ key: 0 });
  useEffect(() => {
    const on = (e: Event) => { setStatus({ state: "idle" }); setPrefill((p) => ({ ...(e as CustomEvent<Prefill>).detail, key: p.key + 1 })); };
    window.addEventListener("quote:prefill", on);
    return () => window.removeEventListener("quote:prefill", on);
  }, [setStatus]);
  const err = (k: string) => errors[k];

  return (
    <section id="devis" className="bg-secondary py-24 md:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <SectionHead eyebrow="Demande de devis" title="Parlons de votre projet" intro="Décrivez votre besoin : location, acquisition, installation ou maintenance. Nos équipes étudient chaque demande." />
          <div className="mt-10 space-y-4 text-sm">
            <a href={telLink(site.phones[0])} className="flex items-center gap-3 font-semibold text-night hover:text-primary"><Phone className="h-5 w-5 text-primary" />{site.phones.join(" / ")}</a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-3 font-semibold text-night hover:text-primary"><Mail className="h-5 w-5 text-primary" />{site.email}</a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-semibold text-night hover:text-primary"><WhatsAppIcon className="h-5 w-5 text-whatsapp" />{site.whatsappDisplay}</a>
          </div>
        </div>
        <div className="rounded-xl border bg-card p-6 shadow-soft md:p-10">
          {status.state === "success" ? <Success onReset={() => setStatus({ state: "idle" })} /> : (
            <form key={prefill.key} onSubmit={onSubmit} noValidate className="relative grid gap-5 sm:grid-cols-2">
              <Honeypot />
              <Field label="Nom et prénom" name="name" required error={err("name")}><input id="name" name="name" autoComplete="name" className={inputCls} aria-invalid={!!err("name")} /></Field>
              <Field label="Société" name="company" required error={err("company")}><input id="company" name="company" autoComplete="organization" className={inputCls} aria-invalid={!!err("company")} /></Field>
              <Field label="Téléphone" name="phone" required error={err("phone")}><input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+212 6 00 00 00 00" className={inputCls} aria-invalid={!!err("phone")} /></Field>
              <Field label="Email professionnel" name="email" required error={err("email")}><input id="email" name="email" type="email" autoComplete="email" className={inputCls} aria-invalid={!!err("email")} /></Field>
              <Field label="Ville / localisation du projet" name="city"><input id="city" name="city" className={inputCls} /></Field>
              <Field label="Type de besoin" name="need" required error={err("need")}>
                <select id="need" name="need" defaultValue={prefill.need ?? ""} className={inputCls} aria-invalid={!!err("need")}>
                  <option value="" disabled>Sélectionner…</option>
                  {needTypes.map((n) => <option key={n}>{n}</option>)}
                </select>
              </Field>
              <Field label="Secteur d'activité" name="sector">
                <select id="sector" name="sector" defaultValue={prefill.sector ?? ""} className={inputCls}>
                  <option value="">Sélectionner…</option>
                  {sectors.map((n) => <option key={n}>{n}</option>)}
                </select>
              </Field>
              <Field label="Délai souhaité" name="timeline"><input id="timeline" name="timeline" placeholder="Ex. : sous 3 mois" className={inputCls} /></Field>
              <div className="sm:col-span-2">
                <Field label="Description du projet" name="description" required error={err("description")}><textarea id="description" name="description" rows={5} className={inputCls} aria-invalid={!!err("description")} /></Field>
              </div>
              <div className="sm:col-span-2"><Consent error={err("consent")} /></div>
              {status.state === "error" && <div className="sm:col-span-2"><Fallback message={status.result.message} /></div>}
              <div className="sm:col-span-2">
                <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={status.state === "loading"}>
                  {status.state === "loading" && <Loader2 className="animate-spin" />}Envoyer ma demande
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function PartnerDialog() {
  const [open, setOpen] = useState(false);
  const { errors, status, setStatus, onSubmit } = useLeadForm("partner");
  useEffect(() => {
    const on = () => { setStatus({ state: "idle" }); setOpen(true); };
    window.addEventListener("partner:open", on);
    return () => window.removeEventListener("partner:open", on);
  }, [setStatus]);
  const err = (k: string) => errors[k];
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-night">Proposer un partenariat</DialogTitle>
          <DialogDescription>Fabricants, distributeurs, bureaux d'études : présentez-nous votre proposition.</DialogDescription>
        </DialogHeader>
        {status.state === "success" ? <Success onReset={() => setStatus({ state: "idle" })} /> : (
          <form onSubmit={onSubmit} noValidate className="relative grid gap-4 sm:grid-cols-2">
            <Honeypot />
            <Field label="Nom" name="p-name" required error={err("name")}><input id="p-name" name="name" className={inputCls} aria-invalid={!!err("name")} /></Field>
            <Field label="Société" name="p-company" required error={err("company")}><input id="p-company" name="company" className={inputCls} aria-invalid={!!err("company")} /></Field>
            <Field label="Email" name="p-email" required error={err("email")}><input id="p-email" name="email" type="email" className={inputCls} aria-invalid={!!err("email")} /></Field>
            <Field label="Téléphone" name="p-phone" required error={err("phone")}><input id="p-phone" name="phone" type="tel" className={inputCls} aria-invalid={!!err("phone")} /></Field>
            <div className="sm:col-span-2">
              <Field label="Type de partenariat" name="p-type" required error={err("type")}>
                <select id="p-type" name="type" defaultValue="" className={inputCls} aria-invalid={!!err("type")}>
                  <option value="" disabled>Sélectionner…</option>
                  {partnershipTypes.map((n) => <option key={n}>{n}</option>)}
                </select>
              </Field>
            </div>
            <div className="sm:col-span-2"><Field label="Message" name="p-message" required error={err("message")}><textarea id="p-message" name="message" rows={4} className={inputCls} aria-invalid={!!err("message")} /></Field></div>
            <div className="sm:col-span-2"><Consent error={err("consent")} /></div>
            {status.state === "error" && <div className="sm:col-span-2"><Fallback message={status.result.message} /></div>}
            <Button type="submit" className="sm:col-span-2" disabled={status.state === "loading"}>{status.state === "loading" && <Loader2 className="animate-spin" />}Envoyer ma proposition</Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
