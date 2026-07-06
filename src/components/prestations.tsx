import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Reveal } from "@/components/reveal";
import { prestations } from "@/lib/data";

function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div
      className="flex h-[190px] w-full items-center justify-center"
      style={{
        background:
          "linear-gradient(135deg, #234a32 0%, #16331f 60%, #1b3a27 100%)",
      }}
      role="img"
      aria-label={label}
    >
      <span className="font-serif text-lg italic tracking-[1px] text-gold/60">
        {label}
      </span>
    </div>
  );
}

export function Prestations() {
  return (
    <section id="prestations" className="bg-forest px-6 py-[88px] md:px-12">
      <div className="mx-auto max-w-[1120px]">
        <Reveal className="mb-14 text-center">
          <div className="text-[13px] uppercase tracking-[4px] text-gold-light">
            Nos prestations
          </div>
          <h2 className="mt-3 font-serif text-[44px] font-semibold tracking-[2px] text-cream">
            L&apos;art du soin, à prix doux
          </h2>
        </Reveal>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-6">
          {prestations.map((p, i) => (
            <Reveal key={p.slotId} delay={0.06 * i}>
              <Card className="flex h-full flex-col gap-0 overflow-hidden rounded-xl border-gold/25 bg-forest-card p-0 text-cream shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-xl hover:shadow-black/35">
                <ImagePlaceholder label={p.placeholder} />
                <CardContent className="flex flex-1 flex-col gap-2.5 p-5 pb-[22px]">
                  <div className="flex items-center justify-between gap-3">
                    <div className="text-base font-medium uppercase tracking-[1.5px] text-cream">
                      {p.nom}
                    </div>
                    <Badge className="whitespace-nowrap rounded-full border border-gold/40 bg-gold/15 px-2.5 py-[3px] text-[13px] font-semibold text-gold-light">
                      dès {p.prix}
                    </Badge>
                  </div>
                  <div className="text-sm leading-[1.55] text-cream/65">
                    {p.desc}
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
