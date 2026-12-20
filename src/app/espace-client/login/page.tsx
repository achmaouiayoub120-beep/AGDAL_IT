"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Eye,
  EyeOff,
  FileText,
  Headphones,
  Loader2,
  Lock,
  Mail,
  MapPin,
  ShieldCheck,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  IconTile,
  SkylineDivider,
  ZelligeCorner,
} from "@/components/ui/Primitives";

export default function ClientLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Forgot password modal
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetMsg, setResetMsg] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, rememberMe }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Identifiants incorrects.");
        setLoading(false);
        return;
      }
      router.push("/espace-client");
      router.refresh();
    } catch {
      setError("Erreur de connexion au serveur.");
      setLoading(false);
    }
  }

  async function handleGoogleDemo() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider: "google" }),
      });
      if (!res.ok) {
        const json = await res.json();
        setError(json.error || "Connexion Google indisponible.");
        setLoading(false);
        return;
      }
      router.push("/espace-client");
      router.refresh();
    } catch {
      setError("Erreur réseau.");
      setLoading(false);
    }
  }

  async function handleForgotSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: resetEmail }),
    });
    const json = await res.json();
    setResetMsg(json.message || json.error || "Demande enregistrée.");
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#020E24] flex flex-col justify-between">
      {/* Fullscreen Kasbah + Shield Platform Background */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/assets/bg-kasbah-dusk.jpg"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-75 brightness-110"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(2,14,36,0.94) 0%, rgba(2,14,36,0.58) 38%, rgba(2,14,36,0.22) 56%, rgba(2,14,36,0.86) 100%)",
          }}
        />
        {/* Glowing center-left platform shield with seamless radial blend */}
        <div
          className="hidden lg:block absolute left-[28%] bottom-10 w-[440px] h-[360px] opacity-95 mix-blend-screen"
          style={{
            maskImage: "radial-gradient(ellipse at center, black 42%, transparent 74%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 42%, transparent 74%)",
          }}
        >
          <Image
            src="/assets/login-shield-platform.jpg"
            alt=""
            fill
            className="object-contain animate-shield-pulse"
          />
        </div>
        {/* Bottom-right circuit lines flourish */}
        <div className="hidden lg:block absolute right-0 bottom-0 w-[520px] h-[160px] opacity-40">
          <Image src="/assets/circuit-lines.svg" alt="" fill className="object-contain object-right-bottom" />
        </div>
      </div>

      <ZelligeCorner position="top-left" className="opacity-70" />

      <div className="relative z-30 max-w-[1540px] mx-auto w-full px-6 md:px-14 pt-6 flex justify-end">
        <Link
          href="/"
          className="btn-gold-outline inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-medium text-[#FFD879]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour au site</span>
        </Link>
      </div>

      {/* Main 2-column Grid */}
      <main className="relative z-20 flex-1 max-w-[1540px] mx-auto w-full px-6 md:px-14 py-6 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        {/* LEFT COLUMN */}
        <div className="lg:col-span-6 space-y-6">
          <BrandLogo size="lg" />

          <div className="space-y-2 pt-2">
            <h1 className="text-5xl md:text-[70px] font-bold text-white leading-none tracking-[-0.03em]">
              Espace <span className="gold-text">Client</span>
            </h1>
            <p className="text-xl md:text-[23px] font-medium text-white/95 max-w-lg leading-snug">
              Votre espace sécurisé pour gérer vos services{" "}
              <span className="gold-text font-semibold">en toute simplicité.</span>
            </p>
          </div>

          <ul className="space-y-3.5 max-w-md pt-2">
            <li className="flex items-center gap-4">
              <IconTile size="md">
                <BarChart3 className="w-5 h-5" />
              </IconTile>
              <span className="text-[15px] text-white/95 leading-snug">
                Suivez vos services
                <br />
                et performances
              </span>
            </li>
            <li className="flex items-center gap-4">
              <IconTile size="md">
                <FileText className="w-5 h-5" />
              </IconTile>
              <span className="text-[15px] text-white/95 leading-snug">
                Consultez vos factures
                <br />
                et contrats
              </span>
            </li>
            <li className="flex items-center gap-4">
              <IconTile size="md">
                <Headphones className="w-5 h-5" />
              </IconTile>
              <span className="text-[15px] text-white/95 leading-snug">
                Créez et suivez vos tickets
                <br />
                de support
              </span>
            </li>
            <li className="flex items-center gap-4">
              <IconTile size="md">
                <ShieldCheck className="w-5 h-5" />
              </IconTile>
              <span className="text-[15px] text-white/95 leading-snug">
                Accédez à vos solutions
                <br />
                (BabScan, BabInfra, AGDAL Care...)
              </span>
            </li>
          </ul>

          <div className="pt-2">
            <p className="font-script text-3xl text-white leading-tight -rotate-2">
              Ensemble, construisons
              <br />
              une infrastructure{" "}
              <span className="text-[#FFD879]">plus sûre.</span>
            </p>
            <svg viewBox="0 0 220 18" className="w-44 h-4 mt-1" fill="none">
              <path
                d="M4 12 Q85 2 212 10"
                stroke="#F2B544"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* RIGHT COLUMN: LOGIN CARD */}
        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="glass-card-gold w-full max-w-[490px] p-7 md:p-10 space-y-6">
            <div className="flex justify-center">
              <BrandLogo size="md" href="/" />
            </div>

            <div className="text-center space-y-1">
              <h2 className="text-3xl font-bold text-white">Bon retour !</h2>
              <p className="text-sm text-[#B9C5E3]">
                Connectez-vous à votre espace client
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div className="relative flex items-center rounded-[14px] bg-[#071529]/90 border border-white/15 focus-within:border-[#F2B544] transition-colors">
                <Mail className="w-4 h-4 text-[#B9C5E3] ml-4 shrink-0" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Adresse email"
                  aria-label="Adresse email"
                  className="w-full bg-transparent px-3.5 py-3.5 text-sm text-white placeholder:text-[#B9C5E3]/75 focus:outline-none"
                />
              </div>

              <div className="relative flex items-center rounded-[14px] bg-[#071529]/90 border border-white/15 focus-within:border-[#F2B544] transition-colors">
                <Lock className="w-4 h-4 text-[#B9C5E3] ml-4 shrink-0" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mot de passe"
                  aria-label="Mot de passe"
                  className="w-full bg-transparent px-3.5 py-3.5 text-sm text-white placeholder:text-[#B9C5E3]/75 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                  className="pr-4 text-[#B9C5E3] hover:text-white cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-2 text-[#D7E0F1] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-white/30 bg-[#071529] accent-[#F2B544]"
                  />
                  <span>Se souvenir de moi</span>
                </label>
                <button
                  type="button"
                  onClick={() => setForgotOpen(true)}
                  className="text-[#F2B544] hover:text-[#FFD879] hover:underline cursor-pointer"
                >
                  Mot de passe oublié ?
                </button>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-xl bg-red-500/15 border border-red-400/45 px-3.5 py-2.5 text-xs text-red-200"
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn-gold w-full py-3.5 text-[15px] inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Connexion...</span>
                  </>
                ) : (
                  <>
                    <span>Se connecter</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>

            <div className="flex items-center gap-3 text-xs text-[#B9C5E3]">
              <div className="h-px bg-white/15 flex-1" />
              <span>ou</span>
              <div className="h-px bg-white/15 flex-1" />
            </div>

            <button
              type="button"
              onClick={handleGoogleDemo}
              disabled={loading}
              className="w-full py-3 rounded-full border border-white/25 bg-[#071529]/75 hover:bg-white/10 transition-colors text-sm font-medium text-white inline-flex items-center justify-center gap-3 cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4">
                <path
                  fill="#EA4335"
                  d="M12 10.2v3.9h5.4c-.2 1.3-1.5 3.9-5.4 3.9-3.2 0-5.9-2.7-5.9-6s2.7-6 5.9-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"
                />
              </svg>
              <span>Se connecter avec Google</span>
            </button>

            <p className="text-center text-xs text-[#B9C5E3]">
              Vous n&apos;avez pas de compte ?{" "}
              <Link
                href="/contact"
                className="text-[#F2B544] font-medium hover:underline"
              >
                Contactez-nous
              </Link>
            </p>
          </div>
        </div>
      </main>

      {/* BOTTOM STRIP + SKYLINE */}
      <footer className="relative z-20 px-6 md:px-14 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#D7E0F1]">
        <div className="flex flex-wrap items-center gap-5">
          <span className="inline-flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#F2B544]" />
            El Jadida / Sidi Bennour, Maroc
          </span>
          <span className="text-white/25">|</span>
          <span className="inline-flex items-center gap-2">
            <Headphones className="w-4 h-4 text-[#F2B544]" />
            Support à délais contractuels (4 h / 1 h)
          </span>
          <span className="text-white/25">|</span>
          <span className="inline-flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F2B544]" />
            Sécurité &amp; Confiance
          </span>
        </div>

        <SkylineDivider className="w-72 opacity-65 hidden md:block" />
      </footer>

      {/* Forgot Password Modal */}
      {forgotOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={() => setForgotOpen(false)}
        >
          <div
            className="glass-card-gold max-w-md w-full p-6 relative space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Fermer"
              onClick={() => setForgotOpen(false)}
              className="absolute top-4 right-4 text-white/70 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-white">
              Réinitialiser votre mot de passe
            </h3>
            <p className="text-xs text-[#B9C5E3]">
              Saisissez votre adresse email professionnelle pour recevoir un lien de réinitialisation.
            </p>
            <form onSubmit={handleForgotSubmit} className="space-y-3">
              <input
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="Email professionnel"
                className="w-full rounded-xl bg-[#071529] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#F2B544]"
              />
              {resetMsg && <p className="text-xs text-[#6EE7B7]">{resetMsg}</p>}
              <button type="submit" className="btn-gold w-full py-2.5 text-sm cursor-pointer">
                Envoyer les instructions
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
