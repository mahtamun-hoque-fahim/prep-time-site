import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Features } from "@/components/Features";
import { Round } from "@/components/Round";
import { Discord } from "@/components/Discord";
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
      </main>
      <ScrollFx />
    </>
  );
}
