"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { EASE } from "@/components/reveal";
import { PHONE, PHONE_HREF, TREATWELL_URL } from "@/lib/data";

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.08 * i, ease: EASE },
  }),
};

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative flex flex-col items-center overflow-hidden border-b border-gold/30 px-6 pb-[92px] pt-[100px] text-center"
      style={{
        background:
          "radial-gradient(ellipse at 50% -20%, #2A5238 0%, #1B3A27 55%, #14301F 100%)",
      }}
    >
      <motion.div
        variants={item}
        initial="hidden"
        animate="visible"
        custom={0}
        className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-3.5 py-[5px] text-[13px] uppercase tracking-[3px] text-gold-light"
      >
        Salon de beauté indien
      </motion.div>
      <motion.h1
        variants={item}
        initial="hidden"
        animate="visible"
        custom={1}
        className="mb-2 mt-6 font-serif text-[clamp(56px,9vw,110px)] font-semibold leading-[1.05] tracking-[8px] text-gold"
      >
        LENAHYA
        <br />
        BEAUTY
      </motion.h1>
      <motion.div
        variants={item}
        initial="hidden"
        animate="visible"
        custom={2}
        className="my-7 h-px w-80 max-w-[60%] bg-cream/50"
      />
      <motion.p
        variants={item}
        initial="hidden"
        animate="visible"
        custom={3}
        className="text-lg tracking-[2px] text-cream"
      >
        20 rue Roger Salengro — 93140 Bondy
      </motion.p>
      <motion.p
        variants={item}
        initial="hidden"
        animate="visible"
        custom={4}
        className="mt-2 text-base tracking-[2px] text-cream/75"
      >
        Ouvert du lundi au dimanche · 10h – 19h30
      </motion.p>
      <motion.div
        variants={item}
        initial="hidden"
        animate="visible"
        custom={5}
        className="mt-10 flex flex-wrap justify-center gap-3"
      >
        <Button
          render={
            <a href={TREATWELL_URL} target="_blank" rel="noopener noreferrer" />
          }
          className="h-12 rounded-lg bg-gold px-8 text-base font-medium tracking-[1px] text-forest-deep shadow-md transition hover:-translate-y-px hover:bg-gold-light"
        >
          Réserver sur Treatwell
        </Button>
        <Button
          render={<a href={PHONE_HREF} />}
          variant="outline"
          className="h-12 rounded-lg border-cream/40 bg-transparent px-8 text-base tracking-[1px] text-cream hover:border-gold-light hover:bg-gold/5 hover:text-gold-light"
        >
          {PHONE}
        </Button>
      </motion.div>
    </section>
  );
}
