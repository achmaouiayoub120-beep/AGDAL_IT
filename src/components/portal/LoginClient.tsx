"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, KeyRound, Loader2, Mail, ShieldCheck } from "lucide-react";
import { GateArch } from "@/components/ui/GateArch";

/**
 * Login « Franchissez le seuil » — signature la porte.
 * Vidéo hero d'Ayoub en fond voilé léger, arche qui se trace en lumière,
 * carte verre transparente, typographie monumentale.
 * Sécurité inchangée : POST /api/auth/login, erreurs génériques du serveur.
 */
export function LoginClient({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Vidéo différée, jamais sous reduced-motion / économie de données.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection?.saveData;
    if (reduced || saveData) return;
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    video.src = mobile
      ? "/assets/real/hero-bab-ayoub-mobile.mp4"
      : "/assets/real/hero-bab-ayoub.mp4";
    video.play().catch(() => undefined);
    const onVisibility = () => {
      if (document.hidden) video.pause();
      else video.play().catch(() => undefined);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Bouton magnétique léger, pointeur fin uniquement.
  function onButtonMove(e: React.MouseEvent<HTMLButtonElement>) {
    const btn = buttonRef.current;
    if (!btn || !window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.12;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    btn.style.transform = `translate(${x}px, ${y}px)`;
  }
  function onButtonLeave() {
    if (buttonRef.current) buttonRef.current.style.transform = "";
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? "Email ou mot de passe incorrect.");
        setBusy(false);
        return;
      }
      // La porte s'illumine, puis on franchit le seuil.
      setSuccess(true);
      const params = new URLSearchParams(window.location.search);
      const redirect = params.get("redirect");
      const target =
        redirect && redirect.startsWith("/espace-client") && !redirect.startsWith("//")
          ? redirect
          : "/espace-client";
      window.setTimeout(() => {
        router.push(target);
        router.refresh();
      }, 650);
    } catch {
      setError("Connexion impossible pour le moment. Réessayez dans un instant.");
      setBusy(false);
    }
  }

  return (
    <main className="login-threshold relative isolate flex min-h-[100svh] items-center overflow-hidden">
      {/* Fond : poster immédiat, vidéo porte différée, voile léger */}
      <Image
        src="/assets/real/hero-bab-ayoub-poster.jpg"
        alt=""
        fill
        priority
        className="object-cover object-center"
      />
      <video
        ref={videoRef}
        poster="/assets/real/hero-bab-ayoub-poster.jpg"
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div aria-hidden="true" className="login-veil absolute inset-0" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-6 py-16 md:px-10 lg:grid-cols-[1.15fr_1fr]">
        {/* Colonne seuil : arche + titre monumental */}
        <section className="login-copy">
          <GateArch className={`login-arch ${success ? "login-arch-lit" : ""}`} />
          <p className="login-eyebrow">Espace client AGDAL IT</p>
          <h1 className="login-title">
            Franchissez
            <br />
            le <em>seuil</em>.
          </h1>
          <p className="login-lede">
            Vos rapports BabScan, vos tickets AGDAL Care, vos contrats et vos
            factures — derrière une seule porte, rattachés à votre entreprise
            uniquement.
          </p>
          <p className="login-note">
            <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0" />
            Accès sur invitation. AGDAL IT est en pré-création et validation
            académique.
          </p>
        </section>

        {/* Carte verre transparente */}
        <section
          aria-labelledby="login-heading"
          className={`login-card ${success ? "login-card-lit" : ""}`}
        >
          <h2 id="login-heading" className="login-card-title">
            Connexion
          </h2>
          <p className="login-card-sub">
            Entrez l&apos;email et le mot de passe de votre compte AGDAL IT.
          </p>

          {!configured && (
            <p role="status" className="login-alert">
              L&apos;espace client est en cours de configuration : l&apos;accès
              n&apos;est pas encore ouvert. Écrivez-nous à{" "}
              <a className="underline" href="mailto:contact@agdal-it.ma">
                contact@agdal-it.ma
              </a>{" "}
              ou au{" "}
              <a className="underline" href="tel:+212629149533">
                +212 6 29 14 95 33
              </a>
              .
            </p>
          )}

          <form onSubmit={onSubmit} noValidate className="mt-6 space-y-5">
            <div>
              <label htmlFor="login-email" className="login-label">
                Adresse email
              </label>
              <div className="login-field">
                <Mail aria-hidden="true" className="login-field-icon" />
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  autoComplete="username"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@entreprise.ma"
                  className="login-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="login-password" className="login-label">
                Mot de passe
              </label>
              <div className="login-field">
                <KeyRound aria-hidden="true" className="login-field-icon" />
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Votre mot de passe"
                  className="login-input pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                  aria-pressed={showPassword}
                  className="login-eye"
                >
                  {showPassword ? (
                    <EyeOff aria-hidden="true" className="h-5 w-5" />
                  ) : (
                    <Eye aria-hidden="true" className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="login-error">
                {error}
              </p>
            )}
            {success && (
              <p role="status" className="login-success">
                Porte ouverte. Bienvenue.
              </p>
            )}

            <button
              ref={buttonRef}
              type="submit"
              disabled={busy || success}
              onMouseMove={onButtonMove}
              onMouseLeave={onButtonLeave}
              className="login-submit"
            >
              {busy && !success ? (
                <>
                  <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
                  Vérification…
                </>
              ) : success ? (
                "Bienvenue"
              ) : (
                "Franchir le seuil"
              )}
            </button>
          </form>

          <p className="login-help">
            Mot de passe oublié ou pas encore d&apos;accès ?{" "}
            <Link className="underline" href="/contact">
              Contactez-nous
            </Link>{" "}
            — réponse sous 48 h ouvrées.
          </p>
        </section>
      </div>

      <style>{`
        .login-veil {
          background:
            linear-gradient(90deg, rgba(2,19,40,.88) 0%, rgba(2,19,40,.62) 46%, rgba(2,19,40,.18) 78%, rgba(2,19,40,.30) 100%),
            linear-gradient(0deg, rgba(2,19,40,.72), transparent 42%);
        }
        html[data-theme="light"] .login-veil {
          background:
            linear-gradient(90deg, rgba(250,246,236,.94) 0%, rgba(250,246,236,.78) 46%, rgba(250,246,236,.28) 78%, rgba(250,246,236,.42) 100%),
            linear-gradient(0deg, rgba(250,246,236,.85), transparent 42%);
        }
        .login-arch { width: min(210px, 44vw); height: auto; margin-bottom: 1.25rem; }
        .login-arch-lit .gate-light { opacity: 1 !important; }
        .login-arch-lit { filter: drop-shadow(0 0 26px rgba(242,181,68,.75)); }
        .login-eyebrow {
          letter-spacing: .32em; text-transform: uppercase; font-size: .72rem;
          font-weight: 700; color: #F2B544;
        }
        html[data-theme="light"] .login-eyebrow { color: #7A4E00; }
        .login-title {
          margin-top: .75rem; font-size: clamp(3rem, 8.5vw, 6.2rem);
          line-height: .98; font-weight: 800; letter-spacing: -.02em; color: #fff;
          text-shadow: 0 2px 30px rgba(0,8,20,.55);
        }
        .login-title em { font-style: italic; color: #FFD879; }
        html[data-theme="light"] .login-title { color: #0A1230; text-shadow: 0 2px 24px rgba(250,246,236,.8); }
        html[data-theme="light"] .login-title em { color: #8A5A00; }
        .login-lede {
          margin-top: 1.25rem; max-width: 34rem; font-size: 1.05rem;
          line-height: 1.65; color: #E6ECF8; text-shadow: 0 1px 14px rgba(0,8,20,.6);
        }
        html[data-theme="light"] .login-lede { color: #1C2A4A; text-shadow: none; }
        .login-note {
          margin-top: 1.5rem; display: flex; gap: .5rem; align-items: center;
          font-size: .85rem; color: #D7E0F1;
        }
        html[data-theme="light"] .login-note { color: #33415E; }
        .login-card {
          border-radius: 1.5rem; padding: clamp(1.5rem, 4vw, 2.5rem);
          background: rgba(4,20,44,.42);
          border: 1px solid rgba(214,168,73,.45);
          box-shadow: inset 0 1px 0 rgba(255,216,121,.25), 0 30px 80px rgba(0,8,20,.45);
          backdrop-filter: blur(18px) saturate(1.25);
          -webkit-backdrop-filter: blur(18px) saturate(1.25);
          color: #F5F7FA;
          transition: box-shadow .6s ease, border-color .6s ease;
        }
        html[data-theme="light"] .login-card {
          background: rgba(255,253,247,.55);
          border-color: rgba(138,90,0,.4);
          box-shadow: inset 0 1px 0 rgba(255,255,255,.7), 0 30px 80px rgba(90,64,10,.22);
          color: #0A1230;
        }
        .login-card-lit {
          border-color: rgba(255,216,121,.95);
          box-shadow: 0 0 0 1px rgba(255,216,121,.5), 0 0 70px rgba(242,181,68,.55);
        }
        .login-card-title { font-size: 1.7rem; font-weight: 800; letter-spacing: -.01em; }
        .login-card-sub { margin-top: .4rem; font-size: .95rem; opacity: .85; line-height: 1.55; }
        .login-label { display: block; margin-bottom: .45rem; font-size: .9rem; font-weight: 650; }
        .login-field { position: relative; }
        .login-field-icon {
          position: absolute; left: .9rem; top: 50%; transform: translateY(-50%);
          width: 1.15rem; height: 1.15rem; opacity: .75; pointer-events: none;
        }
        .login-input {
          width: 100%; min-height: 52px; border-radius: .9rem;
          padding: .8rem 1rem .8rem 2.7rem; font-size: 1rem;
          background: rgba(2,19,40,.55); color: #fff;
          border: 1px solid rgba(215,224,241,.35);
          outline: none; transition: border-color .2s ease, box-shadow .2s ease;
        }
        .login-input::placeholder { color: rgba(215,224,241,.55); }
        html[data-theme="light"] .login-input {
          background: rgba(255,255,255,.75); color: #0A1230;
          border-color: rgba(51,65,94,.35);
        }
        html[data-theme="light"] .login-input::placeholder { color: rgba(51,65,94,.55); }
        .login-input:focus-visible {
          border-color: #F2B544;
          box-shadow: 0 0 0 3px rgba(242,181,68,.45), 0 0 24px rgba(242,181,68,.25);
        }
        .login-eye {
          position: absolute; right: .35rem; top: 50%; transform: translateY(-50%);
          width: 44px; height: 44px; display: grid; place-items: center;
          border-radius: .7rem; opacity: .85;
        }
        .login-eye:focus-visible { outline: 3px solid #F2B544; outline-offset: 2px; }
        .login-submit {
          width: 100%; min-height: 56px; border-radius: 999px;
          display: inline-flex; align-items: center; justify-content: center; gap: .6rem;
          font-size: 1.02rem; font-weight: 800; color: #1A1206;
          background: linear-gradient(180deg, #FFD879 0%, #F2B544 52%, #D9932A 100%);
          box-shadow: 0 14px 36px rgba(217,147,42,.4);
          transition: transform .18s ease, box-shadow .25s ease, opacity .2s ease;
        }
        .login-submit:hover:not(:disabled) { box-shadow: 0 18px 46px rgba(217,147,42,.55); }
        .login-submit:focus-visible { outline: 3px solid #FFD879; outline-offset: 3px; }
        .login-submit:disabled { opacity: .75; cursor: wait; }
        .login-alert, .login-error, .login-success {
          margin-top: 1rem; border-radius: .9rem; padding: .85rem 1rem;
          font-size: .92rem; line-height: 1.55;
        }
        .login-alert { background: rgba(242,181,68,.16); border: 1px solid rgba(242,181,68,.5); }
        .login-error { background: rgba(220,38,38,.18); border: 1px solid rgba(248,113,113,.6); }
        .login-success { background: rgba(37,178,107,.2); border: 1px solid rgba(52,211,153,.65); }
        html[data-theme="light"] .login-error { background: rgba(220,38,38,.1); color: #7F1D1D; }
        html[data-theme="light"] .login-success { background: rgba(37,178,107,.14); color: #065F46; }
        .login-help { margin-top: 1.25rem; font-size: .9rem; line-height: 1.6; opacity: .88; }
        @media (max-width: 1023px) {
          .login-arch { width: 120px; }
          .login-title { font-size: clamp(2.6rem, 13vw, 4rem); }
        }
        @media (prefers-reduced-motion: reduce) {
          .login-card, .login-submit, .login-input { transition: none; }
        }
      `}</style>
    </main>
  );
}
