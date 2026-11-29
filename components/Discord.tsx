import { ArrowRight } from "lucide-react";
import { BotMock } from "./BotMock";
import { URLS } from "@/lib/site";

const botRows = [
  { cmd: "/template create", body: "Save a template for your server: speakers, speech length, bells." },
  { cmd: "/round start", body: "The bot joins your voice channel and posts a live timer message." },
  { cmd: "Buttons", body: "Start, Pause, End turn, Stop bell, +15s to +2m, or a custom extension." },
  { cmd: "Who can press", body: "Whoever started the round, members with Manage Server, or a Timekeeper role." },
];

export function Discord() {
  return (
    <section className="discord" id="discord" aria-labelledby="discord-title">
      <div className="container discord-grid">
        <div className="discord-copy">
          <h2 id="discord-title" data-reveal>
            <span>Debating online?</span>
            <span className="accent-soft">Bring the bell to Discord.</span>
          </h2>
          <p className="discord-lede" data-reveal="1">
            Prep Time Bot is the Discord version. It joins your voice channel, posts a live timer
            message, and plays the same bells.
          </p>
          <ul className="cmd-list">
            {botRows.map((r, i) => (
              <li key={r.cmd} data-reveal={String(Math.min(3, i))}>
                <code>{r.cmd}</code>
                <span>{r.body}</span>
              </li>
            ))}
          </ul>
          <div className="discord-actions" data-reveal="2">
            <a className="btn btn-light" href={URLS.botSetup} target="_blank" rel="noreferrer">
              Set up the bot
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
            <span>Self-hosted. Needs Node.js 22.9 or newer.</span>
          </div>
        </div>

        <div className="laptop-shot discord-laptop" aria-hidden="true" data-reveal="1">
          <img src="/laptop-blank.png" alt="" width={1049} height={609} />
          <div className="laptop-ui">
            <BotMock />
          </div>
        </div>
      </div>
    </section>
  );
}
