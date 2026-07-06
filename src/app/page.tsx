import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Prestations } from "@/components/prestations";
import { Tarifs } from "@/components/tarifs";
import { Infos } from "@/components/infos";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Prestations />
        <Tarifs />
        <Infos />
      </main>
      <SiteFooter />
    </>
  );
}
