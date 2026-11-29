import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Features } from "@/components/Features";
import { Round } from "@/components/Round";
import { Discord } from "@/components/Discord";
import { Install } from "@/components/Install";
import { Faq } from "@/components/Faq";
import { FinalCta, Footer } from "@/components/FinalCta";
import { ScrollFx } from "@/components/ScrollFx";
import { URLS, VERSION } from "@/lib/site";

const software = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Prep Time",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Android 9+",
  softwareVersion: VERSION,
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  description: "A debate timekeeper for Android. Set up a round once, then press Start for each speaker.",
  downloadUrl: URLS.download,
  codeRepository: URLS.appRepo,
};

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Problem />
        <Features />
        <Round />
        <Discord />
        <Install />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <ScrollFx />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(software) }} />
    </>
  );
}
