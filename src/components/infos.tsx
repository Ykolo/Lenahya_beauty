import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";
import { PHONE, PHONE_HREF } from "@/lib/data";

const linkClass =
  "border-b border-gold/50 pb-0.5 text-sm tracking-[1px] text-gold no-underline transition-colors hover:text-gold-light";

function InfoCard({
  title,
  children,
  delay,
}: {
  title: string;
  children: React.ReactNode;
  delay: number;
}) {
  return (
    <Reveal delay={delay} className="h-full">
      <Card className="h-full rounded-xl border-gold/25 bg-forest-card px-6 py-8 text-cream">
        <CardContent className="flex flex-col items-center gap-2.5 p-0 text-center">
          <div className="text-[13px] uppercase tracking-[4px] text-gold-light">
            {title}
          </div>
          {children}
        </CardContent>
      </Card>
    </Reveal>
  );
}

export function Infos() {
  return (
    <section
      id="infos"
      className="border-t border-gold/30 bg-forest-deep px-6 py-[88px] md:px-12"
    >
      <div className="mx-auto grid max-w-[1000px] grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-6">
        <InfoCard title="Adresse" delay={0}>
          <div className="text-lg leading-relaxed">
            20 rue Roger Salengro
            <br />
            93140 Bondy
          </div>
          <a
            href="https://maps.google.com/?q=20+rue+Roger+Salengro+93140+Bondy"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Voir sur la carte
          </a>
        </InfoCard>
        <InfoCard title="Horaires" delay={0.08}>
          <div className="text-lg leading-relaxed">
            Lundi au dimanche
            <br />
            10h – 19h30
          </div>
          <a href={PHONE_HREF} className={linkClass}>
            {PHONE}
          </a>
        </InfoCard>
        <InfoCard title="Instagram" delay={0.16}>
          <div className="flex flex-col items-center gap-2">
            <a
              href="https://instagram.com/lenahya.beauty"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[17px] tracking-[1px] text-cream no-underline transition-colors hover:text-gold-light"
            >
              @lenahya.beauty
            </a>
            <a
              href="https://instagram.com/lenahya_beauty_gagny"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[17px] tracking-[1px] text-cream no-underline transition-colors hover:text-gold-light"
            >
              @lenahya_beauty_gagny
            </a>
          </div>
        </InfoCard>
      </div>
    </section>
  );
}
