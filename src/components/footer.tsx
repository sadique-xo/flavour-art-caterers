import Link from "next/link";
import { SECTION_IDS, SITE } from "@/lib/constants";

const quickLinks = [
  { label: "Services", href: `#${SECTION_IDS.services}` },
  { label: "Cuisines", href: `#${SECTION_IDS.cuisines}` },
  { label: "Gallery", href: `#${SECTION_IDS.gallery}` },
  { label: "Testimonials", href: `#${SECTION_IDS.testimonials}` },
  { label: "Contact", href: `#${SECTION_IDS.contact}` },
] as const;

export function Footer() {
  return (
    <footer className="bg-surface-dark px-4 py-14 text-[#fdf8f0]/85 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl font-semibold text-[#fdf8f0]">
            {SITE.shortName}
          </p>
          <p className="mt-2 text-sm">
            Premium catering &amp; event management in Ranchi, Jharkhand.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wide text-[#fdf8f0] uppercase">
            Quick links
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-accent">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold tracking-wide text-[#fdf8f0] uppercase">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a href={`tel:${SITE.phoneTel}`} className="hover:text-accent">
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent"
              >
                @{SITE.instagramHandle}
              </a>
            </li>
            <li>{SITE.location}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-6xl border-t border-[#fdf8f0]/15 pt-8 text-center text-sm">
        <p>
          Designed by{" "}
          <Link
            href="https://sadique.co"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent hover:underline"
          >
            sadique.co
          </Link>
        </p>
        <p className="mt-2 text-[#fdf8f0]/60">© 2026 {SITE.name}</p>
      </div>
    </footer>
  );
}
