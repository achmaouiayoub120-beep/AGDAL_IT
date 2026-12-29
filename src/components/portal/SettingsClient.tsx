"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Lock, Save, Shield } from "lucide-react";
import { PortalShell } from "@/components/portal/PortalShell";
import type { PortalNotification } from "@/lib/mock/portal-data";

export function SettingsClient({
  user,
  notifications,
}: {
  user: {
    name: string;
    roleLabel: string; role: "admin" | "client";
    avatar: string;
    company: string;
    email: string;
    phone: string;
    emailNotifications: boolean;
    securityAlerts: boolean;
  };
  notifications: PortalNotification[];
}) {
  const [name, setName] = useState(user.name);
  const [company, setCompany] = useState(user.company);
  const [phone, setPhone] = useState(user.phone);
  const [emailNotifications, setEmailNotifications] = useState(
    user.emailNotifications
  );
  const [securityAlerts, setSecurityAlerts] = useState(user.securityAlerts);
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState("");

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSavedMsg("");
    try {
      const res = await fetch("/api/portal/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          phone,
          emailNotifications,
          securityAlerts,
        }),
      });
      if (res.ok) {
        setSavedMsg("Paramètres mis à jour avec succès.");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <PortalShell
      userName={name}
      userRole={user.roleLabel}
      userRoleType={user.role}
      userAvatar={user.avatar}
      notifications={notifications}
    >
      <div>
        <h1 className="portal-h1">Paramètres</h1>
        <p className="text-xs text-[#B9C5E3]">
          Gérez vos coordonnées, préférences d&apos;alertes et sécurité de session.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form onSubmit={handleSave} className="lg:col-span-7 glass-card p-6 space-y-4">
          <h2 className="text-base font-bold text-white">Informations du compte</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1 text-xs text-[#B9C5E3]">
              <span>Nom complet</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl bg-[#061326] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F2B544]"
              />
            </label>
            <label className="space-y-1 text-xs text-[#B9C5E3]">
              <span>Entreprise</span>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full rounded-xl bg-[#061326] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F2B544]"
              />
            </label>
            <label className="space-y-1 text-xs text-[#B9C5E3]">
              <span>Email</span>
              <input
                type="email"
                value={user.email}
                disabled
                className="w-full rounded-xl bg-[#061326]/50 border border-white/10 px-3.5 py-2.5 text-sm text-white/60 cursor-not-allowed"
              />
            </label>
            <label className="space-y-1 text-xs text-[#B9C5E3]">
              <span>Téléphone</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl bg-[#061326] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F2B544]"
              />
            </label>
          </div>

          <div className="pt-2 space-y-2.5">
            <h3 className="text-sm font-semibold text-white">Notifications</h3>
            <label className="flex items-center gap-3 text-xs text-[#D7E0F1] cursor-pointer">
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="w-4 h-4 accent-[#F2B544]"
              />
              <span>Recevoir les mises à jour de tickets et factures par email</span>
            </label>
            <label className="flex items-center gap-3 text-xs text-[#D7E0F1] cursor-pointer">
              <input
                type="checkbox"
                checked={securityAlerts}
                onChange={(e) => setSecurityAlerts(e.target.checked)}
                className="w-4 h-4 accent-[#F2B544]"
              />
              <span>Recevoir les alertes mensuelles du Bulletin du Gardien</span>
            </label>
          </div>

          {savedMsg && (
            <div className="flex items-center gap-2 text-xs text-[#34D399]">
              <CheckCircle2 className="w-4 h-4" />
              <span>{savedMsg}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={saving}
            className="btn-gold px-6 py-2.5 text-xs inline-flex items-center gap-2 cursor-pointer"
          >
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            <span>Enregistrer les modifications</span>
          </button>
        </form>

        <div className="lg:col-span-5 glass-card p-6 space-y-4">
          <div className="flex items-center gap-2.5 text-base font-bold text-white">
            <Shield className="w-5 h-5 text-[#F2B544]" />
            <h2>Sécurité de l&apos;accès</h2>
          </div>
          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs space-y-1.5 text-[#B9C5E3]">
            <div className="flex items-center gap-2 text-white font-semibold">
              <Lock className="w-3.5 h-3.5 text-[#F2B544]" />
              <span>Session chiffrée (cookie HTTP-only signé)</span>
            </div>
            <p>Votre session est active sur ce poste (expiration 24 h).</p>
          </div>
          <p className="text-xs text-[#B9C5E3]">
            Pour modifier votre mot de passe ou activer la double authentification (MFA) sur votre compte production, contactez votre interlocuteur AGDAL Care.
          </p>
        </div>
      </div>
    </PortalShell>
  );
}
