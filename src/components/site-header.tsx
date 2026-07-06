import { Button } from "@/components/ui/button";
import { TREATWELL_URL } from "@/lib/data";

const navLinks = [
  { href: "#prestations", label: "Prestations" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#infos", label: "Infos pratiques" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between gap-4 border-b border-gold/25 bg-forest-deep/90 px-4 py-3.5 backdrop-blur-md sm:gap-6 sm:px-6 md:px-12">
      <a
        href="#accueil"
        className="whitespace-nowrap font-serif text-lg font-semibold tracking-[2px] text-gold no-underline sm:text-2xl sm:tracking-[3px]"
      >
        LENAHYA BEAUTY
      </a>
      <nav className="flex items-center gap-2 text-[15px] tracking-[0.5px]">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hidden rounded-lg px-3.5 py-2 text-cream transition-colors hover:bg-cream/10 sm:inline-block"
          >
            {link.label}
          </a>
        ))}
        <Button
          render={
            <a href={TREATWELL_URL} target="_blank" rel="noopener noreferrer" />
          }
          className="ml-2 h-10 rounded-lg bg-gold px-5 text-base font-medium tracking-[0.5px] text-forest-deep shadow-sm hover:bg-gold-light"
        >
          Réserver
        </Button>
      </nav>
    </header>
  );
}
