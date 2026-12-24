"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Building2,
  CheckCircle2,
  LayoutGrid,
  Loader2,
  Mail,
  MessageSquare,
  Phone,
  Send,
  User,
} from "lucide-react";
import { contactSchema, type ContactFormValues } from "@/lib/validation/schemas";

export function ContactForm({
  defaultSolution,
  defaultMessage,
}: {
  defaultSolution?: string;
  defaultMessage?: string;
}) {
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [serverMsg, setServerMsg] = useState("");

  const validSolutions = ["BabScan", "BabInfra", "AGDAL Lab", "AGDAL Care", "AGDAL Academy", "Autre"] as const;
  const initialSol = validSolutions.includes(
    defaultSolution as (typeof validSolutions)[number]
  )
    ? (defaultSolution as ContactFormValues["solution"])
    : "BabScan";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      solution: initialSol,
      budget: "",
      website: "",
      message: defaultMessage ?? "",
    },
  });

  async function onSubmit(data: ContactFormValues) {
    setSubmitState("loading");
    setServerMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) {
        setSubmitState("error");
        setServerMsg(json.error || "Veuillez vérifier les champs saisis.");
        return;
      }
      setSubmitState("success");
      setServerMsg(json.message || "Merci, nous vous répondons sous 48 h ouvrées.");
      reset({ solution: initialSol, budget: "", website: "", message: defaultMessage ?? "" });
    } catch {
      setSubmitState("error");
      setServerMsg("Erreur de connexion au serveur. Veuillez réessayer.");
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-3">
      {/* Honeypot anti-spam invisible */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="relative flex items-center rounded-[14px] bg-[#061326]/90 border border-white/15 focus-within:border-[#F2B544] transition-colors">
            <User className="w-4 h-4 text-[#F2B544] ml-3.5 shrink-0" />
            <input
              type="text"
              placeholder="Nom complet *"
              aria-label="Nom complet"
              {...register("fullName")}
              className="w-full bg-transparent px-3 py-2.5 text-[13.5px] text-white placeholder:text-[#B9C5E3]/75 focus:outline-none"
            />
          </div>
          {errors.fullName && (
            <p className="text-[11px] text-amber-400 mt-1">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <div className="relative flex items-center rounded-[14px] bg-[#061326]/90 border border-white/15 focus-within:border-[#F2B544] transition-colors">
            <Mail className="w-4 h-4 text-[#F2B544] ml-3.5 shrink-0" />
            <input
              type="email"
              placeholder="Email professionnel *"
              aria-label="Email professionnel"
              {...register("email")}
              className="w-full bg-transparent px-3 py-2.5 text-[13.5px] text-white placeholder:text-[#B9C5E3]/75 focus:outline-none"
            />
          </div>
          {errors.email && (
            <p className="text-[11px] text-amber-400 mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="relative flex items-center rounded-[14px] bg-[#061326]/90 border border-white/15 focus-within:border-[#F2B544] transition-colors">
            <Building2 className="w-4 h-4 text-[#F2B544] ml-3.5 shrink-0" />
            <input
              type="text"
              placeholder="Entreprise *"
              aria-label="Entreprise"
              {...register("company")}
              className="w-full bg-transparent px-3 py-2.5 text-[13.5px] text-white placeholder:text-[#B9C5E3]/75 focus:outline-none"
            />
          </div>
          {errors.company && (
            <p className="text-[11px] text-amber-400 mt-1">{errors.company.message}</p>
          )}
        </div>

        <div>
          <div className="relative flex items-center rounded-[14px] bg-[#061326]/90 border border-white/15 focus-within:border-[#F2B544] transition-colors">
            <Phone className="w-4 h-4 text-[#F2B544] ml-3.5 shrink-0" />
            <input
              type="tel"
              placeholder="Téléphone *"
              aria-label="Téléphone"
              {...register("phone")}
              className="w-full bg-transparent px-3 py-2.5 text-[13.5px] text-white placeholder:text-[#B9C5E3]/75 focus:outline-none"
            />
          </div>
          {errors.phone && (
            <p className="text-[11px] text-amber-400 mt-1">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-7 relative flex items-center rounded-[14px] bg-[#061326]/90 border border-white/15 focus-within:border-[#F2B544] transition-colors">
          <LayoutGrid className="w-4 h-4 text-[#F2B544] ml-3.5 shrink-0" />
          <select
            aria-label="Choisissez une solution"
            {...register("solution")}
            className="w-full bg-[#061326] px-2.5 py-2.5 text-[13px] text-white focus:outline-none rounded-[14px]"
          >
            <option value="BabScan">BabScan — Cybersécurité</option>
            <option value="BabInfra">BabInfra — Cloud &amp; Infra</option>
            <option value="AGDAL Care">AGDAL Care — Support</option>
            <option value="AGDAL Academy">AGDAL Academy — Formation</option>
            <option value="Autre">Autre demande</option>
          </select>
        </div>

        <div className="sm:col-span-5 relative flex items-center rounded-[14px] bg-[#061326]/90 border border-white/15 focus-within:border-[#F2B544] transition-colors">
          <select
            aria-label="Budget indicatif (optionnel)"
            {...register("budget")}
            className="w-full bg-[#061326] px-3 py-2.5 text-[12.5px] text-[#B9C5E3] focus:outline-none rounded-[14px]"
          >
            <option value="">Budget (optionnel)</option>
            <option value="< 10 000 DH">&lt; 10 000 DH</option>
            <option value="10 000 – 30 000 DH">10 000 – 30 000 DH</option>
            <option value="> 30 000 DH">&gt; 30 000 DH</option>
            <option value="Abonnement mensuel">Abonnement mensuel</option>
          </select>
        </div>
      </div>

      <div>
        <div className="relative flex items-start rounded-[14px] bg-[#061326]/90 border border-white/15 focus-within:border-[#F2B544] transition-colors">
          <MessageSquare className="w-4 h-4 text-[#F2B544] ml-3.5 mt-3 shrink-0" />
          <textarea
            rows={3}
            placeholder="Votre message..."
            aria-label="Description du besoin"
            {...register("message")}
            className="w-full bg-transparent px-3 py-2.5 text-[13.5px] text-white placeholder:text-[#B9C5E3]/75 focus:outline-none resize-none"
          />
        </div>
        {errors.message && (
          <p className="text-[11px] text-amber-400 mt-1">{errors.message.message}</p>
        )}
      </div>

      {submitState === "success" && (
        <div className="flex items-center gap-2 rounded-xl bg-[#25B26B]/15 border border-[#25B26B]/45 px-3.5 py-2.5 text-xs text-[#6EE7B7]">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{serverMsg}</span>
        </div>
      )}

      {submitState === "error" && (
        <div className="rounded-xl bg-amber-500/15 border border-amber-400/45 px-3.5 py-2 text-xs text-amber-300">
          {serverMsg}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <div>
          <label className="inline-flex items-center gap-2 text-[12px] text-[#D7E0F1] cursor-pointer">
            <input
              type="checkbox"
              {...register("consent")}
              className="w-4 h-4 rounded border-white/30 bg-[#061326] accent-[#F2B544]"
            />
            <span>
              J&apos;accepte la{" "}
              <Link
                href="/confidentialite"
                className="text-[#FFD879] hover:underline"
              >
                politique de confidentialité
              </Link>
            </span>
          </label>
          {errors.consent && (
            <p className="text-[11px] text-amber-400 mt-1">{errors.consent.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitState === "loading"}
          className="btn-gold px-6 py-2.5 text-[14px] inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
        >
          {submitState === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Envoi...</span>
            </>
          ) : (
            <>
              <span>Envoyer ma demande</span>
              <Send className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
