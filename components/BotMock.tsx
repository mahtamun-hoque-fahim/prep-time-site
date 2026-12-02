/* The bot's timer message (prep-time-bot/src/round.js view()) in a dark chat
   window, drawn for the laptop screen. Sized in cqw of the laptop. */
const speakers = [
  { n: 1, state: "done", on: false },
  { n: 2, state: "speaking · 00:04:18", on: true },
  { n: 3, state: "waiting", on: false },
];

export function BotMock() {
  return (
    <div className="bm">
      <aside className="bm-side">
        <p className="bm-server">Debate Society</p>
        <p className="bm-group">Text</p>
        <p className="bm-chan is-on"># round-room</p>
        <p className="bm-chan"># motions</p>
        <p className="bm-group">Voice</p>
        <p className="bm-chan">Chamber A</p>
        <p className="bm-user"><i className="is-bot" />Prep Time</p>
        <p className="bm-user"><i />Speaker 2</p>
        <p className="bm-user"><i />Judge</p>
      </aside>

      <div className="bm-main">
        <p className="bm-top"># round-room</p>
        <div className="bm-msg">
          <span className="bm-avatar" />
          <div className="bm-body">
            <p className="bm-name">
              Prep Time <b>APP</b>
            </p>
            <div className="bm-embed">
              <p className="bm-title">BP Debate</p>
              <p>
                Speaker 2: <strong>00:04:18</strong> · time up <span className="bm-time">in 4 minutes</span>
              </p>
              <ul>
                {speakers.map((s) => (
                  <li key={s.n} className={s.on ? "is-on" : ""}>
                    <span>{s.on ? "▶" : ""}</span>Speaker {s.n} — {s.state}
                  </li>
                ))}
              </ul>
              <p className="bm-foot">00:07:00 per speaker</p>
            </div>
            <div className="bm-row">
              <span className="g off">Start</span>
              <span className="b">Pause</span>
              <span>End turn</span>
              <span className="r off">Stop bell</span>
            </div>
            <div className="bm-row">
              <span>+15s</span>
              <span>+30s</span>
              <span>+45s</span>
              <span>+1m</span>
              <span>+2m</span>
            </div>
            <div className="bm-row">
              <span>Extend…</span>
              <span className="r">End round</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
