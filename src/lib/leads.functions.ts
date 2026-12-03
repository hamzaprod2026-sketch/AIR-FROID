import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { partnerSchema, quoteSchema, type LeadResult } from "./leads";

// Delivery: set the server secret LEAD_WEBHOOK_URL (e.g. an email provider / automation webhook
// that forwards to contact@airfroid.ma). Without it, submissions are refused honestly.
const input = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("quote"), data: z.unknown() }),
  z.object({ kind: z.literal("partner"), data: z.unknown() }),
]);

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => input.parse(d))
  .handler(async ({ data }): Promise<LeadResult> => {
    const schema = data.kind === "quote" ? quoteSchema : partnerSchema;
    const parsed = schema.safeParse(data.data);
    if (!parsed.success) return { ok: false, reason: "invalid", message: parsed.error.issues[0]?.message ?? "Données invalides" };
    if ((parsed.data as { website?: string }).website) return { ok: true }; // bot: silently drop

    const url = process.env["LEAD_WEBHOOK_URL"];
    if (!url) {
      return {
        ok: false,
        reason: "not_configured",
        message: "L'envoi en ligne n'est pas encore activé. Contactez-nous par téléphone, email ou WhatsApp.",
      };
    }
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: data.kind, to: "contact@airfroid.ma", receivedAt: new Date().toISOString(), ...parsed.data }),
      });
      if (!res.ok) return { ok: false, reason: "failed", message: "L'envoi a échoué. Veuillez réessayer ou nous appeler." };
      return { ok: true };
    } catch {
      return { ok: false, reason: "failed", message: "L'envoi a échoué. Veuillez réessayer ou nous appeler." };
    }
  });
