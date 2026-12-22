import Link from "next/link";
import { FOOTER_LINKS, LEGAL_LINKS, POLLS_LINK, withPollsLink } from "@/lib/constants";
import { getPublicPolls } from "@/lib/polls";
import { SocialLinks } from "./SocialLinks";
import { AdSlot } from "@/components/sections/AdSlot";
import { Logo } from "@/components/ui/Logo";
import { getSiteSettings } from "@/lib/queries";
import { getLegalIdentity } from "@/lib/legal";

export async function Footer() {
  const settings = await getSiteSettings().catch(() => null);
  const legal = getLegalIdentity(settings);
  const hasPolls = ((await getPublicPolls().catch(() => [])) ?? []).length > 0;
  const footerLinks = withPollsLink(FOOTER_LINKS, hasPolls, POLLS_LINK as never);
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <AdSlot placement="FOOTER" className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8" />

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-[1fr_1.5fr_1fr]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Logo size={48} />
            <p className="mt-3 max-w-xs text-sm italic text-muted-foreground">
              « Le Média qui vit le foot. »
            </p>
            <SocialLinks
              className="mt-5"
              overrides={{
                facebook: settings?.facebookUrl,
                instagram: settings?.instagramUrl,
                tiktok: settings?.tiktokUrl,
                youtube: settings?.youtubeUrl,
                snapchat: settings?.snapchatUrl,
                x: settings?.xUrl,
              }}
            />
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">
              Navigation
            </h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 lg:gap-x-8">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary lg:min-h-9"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-foreground">
              Informations
            </h2>
            <ul className="mt-3">
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary lg:min-h-9"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">{settings?.address || "Dakar, Sénégal"}</p>
            <a
              href={`mailto:${settings?.email || "footballmediaafriquesport@gmail.com"}`}
              className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-primary lg:min-h-9"
            >
              {settings?.email || "footballmediaafriquesport@gmail.com"}
            </a>
            {(settings?.phone || settings?.phone2) && (
              <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
                {settings?.phone && (
                  <a
                    href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                    className="inline-flex min-h-11 items-center transition-colors hover:text-primary lg:min-h-9"
                  >
                    {settings.phone}
                  </a>
                )}
                {settings?.phone && settings?.phone2 && <span>/</span>}
                {settings?.phone2 && (
                  <a
                    href={`tel:${settings.phone2.replace(/\s+/g, "")}`}
                    className="inline-flex min-h-11 items-center transition-colors hover:text-primary lg:min-h-9"
                  >
                    {settings.phone2}
                  </a>
                )}
              </p>
            )}
          </div>
        </div>

        {/* pb-20: keeps the legal line clear of the floating WhatsApp button (fixed bottom-right, 56px + 20px). */}
        <div className="mt-10 flex flex-col gap-1.5 border-t border-border pb-20 pt-6 text-xs text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} FMA SPORT — Tous droits réservés.</p>
          <p>
            <span className="whitespace-nowrap">NINEA : {legal.ninea}</span>
            <span aria-hidden="true"> · </span>
            <span className="whitespace-nowrap">RCCM : {legal.rccm}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
