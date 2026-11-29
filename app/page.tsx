import { Header } from "@/components/Header";
import { ScrollFx } from "@/components/ScrollFx";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">

      </main>
      <ScrollFx />
    </>
  );
}
