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
    </>
  );
}
