import { z } from "zod";
import { needTypes, partnershipTypes } from "@/config/site";

const phone = z
  .string()
  .trim()
  .regex(/^\+?[0-9\s().-]{8,20}$/, "Numéro de téléphone invalide");

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom").max(100),
  company: z.string().trim().min(2, "Indiquez votre société").max(120),
  phone,
  email: z.string().trim().email("Adresse email invalide").max(160),
  city: z.string().trim().max(100).optional().default(""),
  need: z.enum(needTypes, { errorMap: () => ({ message: "Choisissez un type de besoin" }) }),
  sector: z.string().trim().max(100).optional().default(""),
  description: z.string().trim().min(10, "Décrivez votre projet (10 caractères min.)").max(3000),
  timeline: z.string().trim().max(100).optional().default(""),
  consent: z.literal(true, { errorMap: () => ({ message: "Consentement requis" }) }),
  website: z.string().max(0).optional().default(""), // honeypot
});

export const partnerSchema = z.object({
  name: z.string().trim().min(2, "Indiquez votre nom").max(100),
  company: z.string().trim().min(2, "Indiquez votre société").max(120),
  email: z.string().trim().email("Adresse email invalide").max(160),
  phone,
  type: z.enum(partnershipTypes, { errorMap: () => ({ message: "Choisissez un type" }) }),
  message: z.string().trim().min(10, "Message trop court").max(3000),
  consent: z.literal(true, { errorMap: () => ({ message: "Consentement requis" }) }),
  website: z.string().max(0).optional().default(""),
});

export type LeadResult = { ok: true } | { ok: false; reason: "not_configured" | "invalid" | "failed"; message: string };
