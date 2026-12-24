import { z } from "zod";

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Veuillez saisir votre nom complet (min. 2 caractères).")
    .max(100),
  email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse email professionnelle valide."),
  company: z
    .string()
    .trim()
    .min(2, "Veuillez indiquer le nom de votre entreprise.")
    .max(120),
  phone: z
    .string()
    .trim()
    .min(8, "Veuillez saisir un numéro de téléphone valide.")
    .max(30),
  solution: z.enum([
    "BabScan",
    "BabInfra",
    "AGDAL Lab",
    "AGDAL Care",
    "AGDAL Academy",
    "Autre",
  ]),
  budget: z.string().trim().max(60).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Décrivez brièvement votre besoin (min. 10 caractères).")
    .max(2500),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Vous devez accepter la politique de confidentialité.",
    }),
  }),
  website: z.string().max(0).optional(), // Honeypot anti-spam
});

export const newsletterSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Veuillez saisir une adresse email valide."),
});

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .email("Adresse email invalide."),
  password: z
    .string()
    .min(6, "Le mot de passe doit contenir au moins 6 caractères."),
  rememberMe: z.boolean().optional().default(false),
});

export const ticketCreateSchema = z.object({
  title: z
    .string()
    .trim()
    .min(4, "Le sujet doit contenir au moins 4 caractères.")
    .max(140),
  category: z.enum([
    "Réseau & VPN",
    "Cloud & Infrastructure",
    "Cybersécurité & BabScan",
    "Support & Maintenance",
    "Formation Academy",
  ]),
  priority: z.enum(["Normale", "Élevée", "Critique"]),
  description: z
    .string()
    .trim()
    .min(10, "Veuillez détailler votre demande (min. 10 caractères).")
    .max(2000),
});

export const ticketReplySchema = z.object({
  ticketId: z.string().min(1),
  message: z.string().trim().min(2, "Message trop court.").max(1500),
});

export const profileUpdateSchema = z.object({
  name: z.string().trim().min(2).max(100),
  company: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(8).max(30),
  emailNotifications: z.boolean(),
  securityAlerts: z.boolean(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type NewsletterValues = z.infer<typeof newsletterSchema>;
export type LoginValues = z.infer<typeof loginSchema>;
export type TicketCreateValues = z.infer<typeof ticketCreateSchema>;
