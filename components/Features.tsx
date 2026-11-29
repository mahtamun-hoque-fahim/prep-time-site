import { BellRing, Hand, Plus, Smartphone, Timer, WifiOff } from "lucide-react";
import { Phone } from "./Phone";

const features = [
  { icon: Timer, text: "Set up once. Every speaker gets the same time and the same bells." },
  { icon: Hand, text: "One tap per speaker. When the next one reaches the dias, press Start." },
  { icon: BellRing, text: "Warning bells ring once. At time up the bell keeps ringing until you stop it." },
  { icon: Plus, text: "Extra time in a tap: +15s, +30s, +45s, +1m, +2m, or any number of seconds." },
  { icon: Smartphone, text: "Switch apps and the countdown follows you in a small pill at the top (Android 16)." },
  { icon: WifiOff, text: "Works offline. No account, no ads." },
];

export function Features() {
  return (
    <section className="showcase" id="features" aria-labelledby="features-title">
      <div className="container showcase-grid">
        <div className="showcase-shot" data-reveal>
          <Phone src="/home.jpg" alt="The home screen with a saved BP Debate: 3 speakers, 10 minutes each" />
        </div>
        <div className="showcase-copy">
          <h2 id="features-title" data-reveal>
            Set up once.
            <br />
            Tap once per speaker.
          </h2>
          <p data-reveal="1">
            Make a template, say &ldquo;BP Debate, 3 speakers, 7 minutes, bells at 1:00 and
            6:00&rdquo;, and run it every round.
          </p>
          <ul className="bullets">
            {features.map(({ icon: Icon, text }, i) => (
              <li key={text} data-reveal={String(Math.min(3, i))}>
                <Icon size={18} strokeWidth={2} aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
