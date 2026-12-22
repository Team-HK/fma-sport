import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { getSiteSettings } from "@/lib/queries";
import { getLegalIdentity } from "@/lib/legal";

export const metadata: Metadata = { title: "Mentions légales" };

export default async function MentionsLegalesPage() {
  const legal = getLegalIdentity(await getSiteSettings().catch(() => null));
  return (
    <>
      <PageHeader title="Mentions légales" />
      <div className="mx-auto max-w-3xl px-4 py-10 text-sm leading-relaxed text-foreground sm:px-6">
        <h2 className="font-heading text-lg font-semibold">Éditeur du site</h2>
        <dl className="mt-3 divide-y divide-border rounded-xl border border-border bg-card">
          {[
            ["Raison sociale", legal.name],
            ["NINEA", legal.ninea],
            ["RCCM", legal.rccm],
            ["Siège", legal.registeredOffice],
            ["Immatriculation", legal.registrationDate],
          ].map(([label, value]) => (
            <div key={label} className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:gap-4">
              <dt className="w-40 shrink-0 font-medium text-muted-foreground">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6">
          Le site FMA SPORT est édité depuis Dakar, Sénégal. Pour toute question relative à
          l&apos;édition du site, contactez-nous à
          {" "}
          <a href="mailto:footballmediaafriquesport@gmail.com" className="text-primary hover:underline">
            footballmediaafriquesport@gmail.com
          </a>
          .
        </p>
        <p className="mt-4">
          L&apos;ensemble des contenus (textes, images, vidéos) publiés sur FMA SPORT est protégé
          par le droit d&apos;auteur. Toute reproduction sans autorisation préalable est interdite.
        </p>
      </div>
    </>
  );
}
