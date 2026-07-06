export const TREATWELL_URL = "https://www.treatwell.fr/salon/lenahya-beauty/";
export const PHONE = "09 81 31 10 16";
export const PHONE_HREF = "tel:0981311016";

export type TarifItem = { nom: string; prix: string; note?: string };
export type TarifCategorie = { titre: string; items: TarifItem[] };

export const tarifs: TarifCategorie[] = [
  {
    titre: "Épilation au fil",
    items: [
      { nom: "Sourcils", prix: "5 €" },
      { nom: "Lèvres", prix: "5 €" },
      { nom: "Menton", prix: "5 €" },
      { nom: "Joues", prix: "5 €" },
      { nom: "Visage complet", prix: "16 €" },
      { nom: "Teinture sourcils", prix: "8 €", note: "Supplément avec la cire" },
    ],
  },
  {
    titre: "Épilation à la cire",
    items: [
      { nom: "Aisselles", prix: "10 €" },
      { nom: "Demi-bras", prix: "12 €" },
      { nom: "Bras entier", prix: "15 €" },
      { nom: "Demi-jambe", prix: "15 €" },
      { nom: "Jambe entière", prix: "23 €" },
      { nom: "Semi-maillot", prix: "18 €" },
      { nom: "Maillot intégral", prix: "20 €" },
    ],
  },
  {
    titre: "Soins du visage",
    items: [
      { nom: "Soin simple · 35 min", prix: "20 €", note: "Massage + gommage + masque" },
      {
        nom: "Soin complet · 45 min",
        prix: "30 €",
        note: "Massage + gommage + masque + retrait des points noirs",
      },
    ],
  },
  {
    titre: "Massage",
    items: [
      { nom: "Massage de la tête · 20 min", prix: "20 €" },
      { nom: "Massage du corps · 40 min", prix: "50 €" },
      { nom: "Gommage du corps · 45 min", prix: "55 €" },
    ],
  },
  {
    titre: "Beauté des mains",
    items: [
      { nom: "Manucure simple", prix: "15 €" },
      { nom: "Pose vernis avec limage", prix: "10 €" },
      { nom: "Manucure simple + pose vernis", prix: "20 €" },
      { nom: "French manucure", prix: "25 €" },
      { nom: "Manucure avec semi-permanent", prix: "32 €" },
    ],
  },
  {
    titre: "Beauté des pieds",
    items: [
      { nom: "Soin pédicure", prix: "25 €" },
      { nom: "Pédicure + pose vernis", prix: "30 €" },
      { nom: "Pédicure + vernis semi-permanent", prix: "40 €" },
      { nom: "Pédicure + french simple", prix: "32 €" },
      { nom: "Pédicure + french permanent", prix: "45 €" },
      { nom: "Retrait vernis semi-permanent", prix: "10 €" },
    ],
  },
  {
    titre: "Tatouage indien",
    items: [
      { nom: "Henna simple", prix: "dès 5 €" },
      { nom: "Henna mariage", prix: "30 €" },
    ],
  },
];

export type Prestation = {
  slotId: string;
  nom: string;
  prix: string;
  placeholder: string;
  desc: string;
};

export const prestations: Prestation[] = [
  {
    slotId: "presta-visage",
    nom: "Soins du visage",
    prix: "20 €",
    placeholder: "Photo soin visage",
    desc: "Massage, gommage et masque pour une peau éclatante.",
  },
  {
    slotId: "presta-fil",
    nom: "Épilation au fil",
    prix: "5 €",
    placeholder: "Photo épilation au fil",
    desc: "La technique indienne traditionnelle, précise et douce.",
  },
  {
    slotId: "presta-mains",
    nom: "Beauté des mains",
    prix: "15 €",
    placeholder: "Photo manucure",
    desc: "Manucure simple, french ou semi-permanent.",
  },
  {
    slotId: "presta-pieds",
    nom: "Beauté des pieds",
    prix: "25 €",
    placeholder: "Photo pédicure",
    desc: "Soin pédicure complet, pose de vernis au choix.",
  },
];

export type Forfait = { nom: string; prix: string };

export const forfaits: Forfait[] = [
  { nom: "Aisselles + maillot + jambe entière", prix: "48 €" },
  { nom: "Massage de la tête + visage complet", prix: "34 €" },
  { nom: "Sourcils + soin complet + teinture sourcils", prix: "40 €" },
];
