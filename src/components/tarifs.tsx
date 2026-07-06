"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Reveal } from "@/components/reveal";
import { forfaits, tarifs, TREATWELL_URL } from "@/lib/data";

export function Tarifs() {
  const [tab, setTab] = useState(tarifs[0].titre);
  const active = tarifs.find((t) => t.titre === tab) ?? tarifs[0];

  return (
    <section id="tarifs" className="bg-cream px-6 py-[88px] text-ink md:px-12">
      <div className="mx-auto max-w-[900px]">
        <Reveal className="mb-12 text-center">
          <div className="text-[13px] uppercase tracking-[4px] text-gold-dark">
            Carte des soins
          </div>
          <h2 className="mt-3 font-serif text-[44px] font-semibold tracking-[2px] text-forest">
            Nos tarifs
          </h2>
        </Reveal>

        <Tabs value={tab} onValueChange={setTab}>
          <Reveal className="flex justify-center">
            <TabsList className="h-auto flex-wrap justify-center gap-1 rounded-[10px] bg-forest/10 p-[5px] group-data-horizontal/tabs:h-auto">
              {tarifs.map((cat) => (
                <TabsTrigger
                  key={cat.titre}
                  value={cat.titre}
                  className="h-auto flex-none rounded-[7px] px-4 py-2 text-[14.5px] font-medium tracking-[0.3px] text-ink/65 transition-colors hover:text-forest data-active:bg-cream-card data-active:text-forest data-active:shadow-sm"
                >
                  {cat.titre}
                </TabsTrigger>
              ))}
            </TabsList>
          </Reveal>

          <motion.div
            key={active.titre}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mt-7"
          >
            <Card className="rounded-xl border-forest/15 bg-cream-card px-10 py-9 shadow-sm">
              <CardContent className="p-0">
                <h3 className="mb-1 font-serif text-3xl font-semibold text-forest">
                  {active.titre}
                </h3>
                <div className="mb-5 h-0.5 w-12 bg-gold" />
                <div className="flex flex-col">
                  {active.items.map((it) => (
                    <div
                      key={it.nom}
                      className="border-b border-forest/10 py-3"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-base">{it.nom}</span>
                        <span className="whitespace-nowrap text-base font-semibold text-forest">
                          {it.prix}
                        </span>
                      </div>
                      {it.note && (
                        <div className="mt-0.5 text-[13.5px] italic text-ink/60">
                          {it.note}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </Tabs>

        <Reveal className="mt-16">
          <Card className="rounded-xl border-transparent bg-forest px-10 py-11 text-cream shadow-lg shadow-forest/25">
            <CardContent className="p-0">
              <div className="mb-8 text-center">
                <h3 className="font-serif text-[32px] font-semibold text-gold">
                  Nos forfaits
                </h3>
              </div>
              <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5">
                {forfaits.map((f) => (
                  <div
                    key={f.nom}
                    className="flex flex-col items-center gap-2.5 rounded-xl border border-gold/35 bg-gold/5 px-[22px] py-[26px] text-center transition-all duration-300 hover:-translate-y-[3px] hover:border-gold/70"
                  >
                    <div className="font-serif text-4xl font-semibold text-gold-light">
                      {f.prix}
                    </div>
                    <div className="text-[15px] leading-normal tracking-[0.3px] text-cream/90">
                      {f.nom}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </Reveal>

        <Reveal className="mt-[52px] text-center">
          <Button
            render={
              <a
                href={TREATWELL_URL}
                target="_blank"
                rel="noopener noreferrer"
              />
            }
            className="h-12 rounded-lg bg-forest px-9 text-base font-medium tracking-[1px] text-gold-light shadow-md transition hover:-translate-y-px hover:bg-forest-hover"
          >
            Prendre rendez-vous sur Treatwell
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
