import { Mark } from "./Mark";
import { Footer } from "./FinalCta";

/* Shell for the Terms and Privacy pages: plain reading column, no reveal effects. */
export function Legal({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <header className="legal-header">
        <div className="container">
          <a className="wordmark" href="/" aria-label="Prep Time home">
            <Mark size={26} />
            <span>Prep Time</span>
          </a>
        </div>
      </header>
      <main id="main" className="container legal">
        <h1>{title}</h1>
        <p className="legal-updated">Last updated: {updated}</p>
        {children}
      </main>
      <Footer />
    </>
  );
}
