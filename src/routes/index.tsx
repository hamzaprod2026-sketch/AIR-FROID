import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { About, CtaBand, Expertise, Hero, Method, References, Sectors, Solutions, Stats } from "@/components/site/Sections";
import { PartnerDialog, QuoteSection } from "@/components/site/Forms";
import { ChatWidget, Contact, Footer } from "@/components/site/Bottom";
import { site } from "@/config/site";

const title = "AIR FROID SOLUTIONS | Froid industriel au Maroc";
const description =
  "AIR FROID SOLUTIONS accompagne les professionnels au Maroc : location, acquisition, installation et maintenance de solutions de froid industriel.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "keywords", content: "froid industriel Maroc, réfrigération industrielle Casablanca, location groupe froid Maroc, location chiller Maroc, maintenance frigorifique industrielle, chambre froide industrielle, refroidissement industriel, traitement d'air industriel" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_MA" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: site.url + "/" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: site.name,
        url: site.url,
        email: site.email,
        telephone: site.phones,
        address: { "@type": "PostalAddress", streetAddress: "196 boulevard Ambassadeur Ben Aïcha, Roches Noires", postalCode: "20300", addressLocality: "Casablanca", addressCountry: "MA" },
      }),
    }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <About />
        <Solutions />
        <Sectors />
        <Expertise />
        <Method />
        <References />
        <CtaBand />
        <QuoteSection />
        <Contact />
      </main>
      <Footer />
      <PartnerDialog />
      <ChatWidget />
    </>
  );
}
