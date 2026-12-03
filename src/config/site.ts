// Central configuration — edit company info, figures, links and form settings here.
export const site = {
  name: "AIR FROID SOLUTIONS",
  url: "https://airfroid.ma",
  address: "196 boulevard Ambassadeur Ben Aïcha, 20300 Roches Noires, Casablanca, Maroc",
  phones: ["+212 522 40 30 91", "+212 522 40 30 92"] as const,
  email: "contact@airfroid.ma",
  whatsappNumber: "212661451078",
  whatsappDisplay: "+212 661 45 10 78",
  whatsappHeaderMsg: "Bonjour, je souhaite obtenir des informations sur vos solutions industrielles.",
  whatsappDefaultMsg:
    "Bonjour, je souhaite échanger avec AIR FROID SOLUTIONS concernant un besoin en froid industriel.",
  mapsQuery: "196 boulevard Ambassadeur Ben Aïcha, Roches Noires, Casablanca",
  // Figures from official communication — confirm before production.
  stats: [
    { value: "30+", label: "ans d'expérience" },
    { value: "2 000 m²", label: "d'ateliers" },
    { value: "National", label: "intervention partout au Maroc" },
    { value: "~20", label: "collaborateurs spécialisés" },
  ],
  // References cited in the official brochure. Logos shown only once validated assets are provided.
  references: ["COSUMAR", "Lafarge", "Danone", "Air Liquide", "Lesieur", "Coca-Cola", "Ciments du Maroc", "Laprophan"],
  showReferences: true,
  // Activate when real project sheets are provided.
  projects: [] as { title: string; sector: string; description: string; image: string }[],
  // Official social URLs — leave empty until verified.
  socials: [] as { label: string; href: string }[],
};

export const waLink = (msg = site.whatsappDefaultMsg) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(msg)}`;
export const telLink = (p: string) => `tel:${p.replace(/\s/g, "")}`;

export const needTypes = ["Location", "Acquisition", "Installation", "Maintenance", "Rénovation", "Conseil technique", "Autre"] as const;
export const sectors = ["Agroalimentaire, agriculture et pêche", "Industrie", "Chimie et pharmaceutique", "BTP", "Logistique", "Autre"] as const;
export const partnershipTypes = ["Fournisseur / fabricant", "Distributeur", "Bureau d'études / intégrateur", "Sous-traitance", "Autre"] as const;
