import { DownloadButton } from "./DownloadButton";
import { Phone } from "./Phone";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-art" aria-hidden="true">
        <img data-reveal data-drift className="hero-glow" src="/glow-bottom-right.png" alt="" width={871} height={871} />
        <img data-reveal="2" data-drift className="hero-orb-a" src="/orb-small.png" alt="" width={166} height={166} />
        <img data-reveal="3" data-drift className="hero-orb-b" src="/orb-large.png" alt="" width={309} height={309} />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 data-reveal>
            Keep time.
            <span className="accent">Ring the bell.</span>
          </h1>
          <p className="hero-sub" data-reveal="1">
            Set up a round once, then press Start for each speaker. Prep Time rings a bell the whole
            room can hear.
          </p>
          <div className="hero-actions" data-reveal="2">
            <DownloadButton />
            <a className="btn btn-ghost" href="#discord">
              Debating on Discord?
            </a>
          </div>
        </div>

        <div className="hero-phones" aria-hidden="true">
          <Phone className="phone-back" src="/launch.jpg" alt="" reveal="2" />
          <Phone className="phone-front" src="/running.jpg" alt="" reveal="1" />
        </div>
      </div>
    </section>
  );
}
