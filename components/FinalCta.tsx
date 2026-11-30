import { DownloadButton } from "./DownloadButton";
import { Mark } from "./Mark";
import { Phone } from "./Phone";
import { URLS } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="cta-art" aria-hidden="true">
        <img data-reveal data-drift className="cta-glow-a" src="/glow-bottom-right.png" alt="" width={871} height={871} />
        <img data-reveal="1" data-drift className="cta-glow-b" src="/glow-top-left.png" alt="" width={651} height={651} />
        <img data-reveal="2" data-drift className="cta-orb" src="/orb-large.png" alt="" width={309} height={309} />
      </div>
      <div className="container cta-grid">
        <div className="cta-copy" data-reveal>
          <h2 id="cta-title">Next speaker, please.</h2>
          <p>Install Prep Time before your next round. Free, offline, and ready in a minute.</p>
          <DownloadButton className="btn-lg" />
        </div>
        <Phone className="cta-phone" src="/launch.jpg" alt="" reveal="1" />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-bar">
        <a className="wordmark" href="#top" aria-label="Prep Time, back to top">
          <Mark size={24} />
          <span>Prep Time</span>
        </a>
        <nav className="footer-links" aria-label="Project links">
          <a href={URLS.appRepo} target="_blank" rel="noreferrer">
            Android app on GitHub
          </a>
          <a href={URLS.botRepo} target="_blank" rel="noreferrer">
            Discord bot on GitHub
          </a>
          <a href={URLS.siteRepo} target="_blank" rel="noreferrer">
            Site source
          </a>
          <a href="/terms/">Terms</a>
          <a href="/privacy/">Privacy</a>
        </nav>
      </div>
    </footer>
  );
}
