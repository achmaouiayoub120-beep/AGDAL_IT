import Link from "next/link";
import { SiteShell } from "@/components/layout/SiteShell";
import { PageHero } from "@/components/ui/PageHero";
import { GoldButton, OutlineGoldButton } from "@/components/ui/Primitives";

/**
 * Portail verrouillé pendant la pré-création (vague 3 sécurité).
 * Aucun compte client réel n'existe encore : pas de formulaire de
 * connexion, pas de bouton Google, pas de compte de démonstration.
 * L'accès ouvrira sur invitation, avec une authentification réelle.
 */
export default function LoginPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Espace client"
        title="Espace client en préparation."
        description="AGDAL IT est en pré-création et validation académique. Aucun compte client n'existe encore : l'accès à l'espace client ouvrira sur invitation, lorsque les premiers contrats seront signés."
      >
        <GoldButton href="/contact?solution=BabScan">
          Réserver mon BabScan gratuit
        </GoldButton>
        <OutlineGoldButton href="/trust-center">
          Voir notre transparence
        </OutlineGoldButton>
      </PageHero>

      <section className="bg-[#020817] py-14 md:py-20">
        <div className="mx-auto max-w-[760px] px-6 md:px-10">
          <h2 className="text-2xl font-semibold">Vous attendez un accès ?</h2>
          <p className="mt-4 leading-relaxed opacity-80">
            Écrivez-nous à{" "}
            <Link className="underline" href="mailto:contact@agdal-it.ma">
              contact@agdal-it.ma
            </Link>{" "}
            ou appelez le{" "}
            <Link className="underline" href="tel:+212629149533">
              +212 6 29 14 95 33
            </Link>{" "}
            (lundi au vendredi, 9 h – 18 h). Nous vous répondons sous 48 h
            ouvrées.
          </p>
          <p className="mt-4 leading-relaxed opacity-80">
            Le futur portail donnera accès à vos rapports BabScan, vos tickets
            AGDAL Care, vos contrats et vos factures — avec des données
            rattachées à votre entreprise uniquement.
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
