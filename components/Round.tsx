import { Phone } from "./Phone";

const round = [
  {
    src: "/editor.jpg",
    alt: "The editor: name, speakers, speech length and bell moments",
    title: "Set up the round",
    body: "Name it, choose how many speakers, the speech length, and when the bells ring.",
  },
  {
    src: "/extend.jpg",
    alt: "The extend sheet with +15s to +2m buttons",
    title: "Extend when the judge allows",
    body: "Pause for a point of order, end a turn early, or add time without stopping the clock.",
  },
  {
    src: "/time-up.jpg",
    alt: "The ring turns red and counts overtime",
    title: "Time is up",
    body: "The ring turns red and counts overtime, like +00:00:12. The bell rings until you tap it.",
  },
];

export function Round() {
  return (
    <section className="round" id="round" aria-labelledby="round-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="round-title">A round, start to finish</h2>
          <p>The dots on the ring show where the bells will ring.</p>
        </div>
        <ol className="round-grid">
          {round.map((r, i) => (
            <li key={r.title} data-reveal={String(i)}>
              <Phone src={r.src} alt={r.alt} />
              <span className="round-num">0{i + 1}</span>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
