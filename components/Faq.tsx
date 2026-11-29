import { ChevronDown } from "lucide-react";
import { VERSION } from "@/lib/site";

const questions = [
  { q: "Is it free?", a: "Yes. No account, no ads, and it works offline." },
  {
    q: "Which phones does it run on?",
    a: "Android 9 or newer. The countdown pill needs Android 16; older phones show a regular notification with the countdown instead.",
  },
  {
    q: "Will the bell ring if my phone is on silent?",
    a: "Yes. Prep Time uses the alarm sound and raises the alarm volume to full while a timer is open. It puts your volume back when you leave.",
  },
  {
    q: "What if the screen turns off?",
    a: "The screen stays on while the timer is open, and the bells still ring on time if it turns off.",
  },
  {
    q: "Can I change the bell sound?",
    a: "The time-up bell is your phone's alarm sound. Change the default alarm sound in your phone's settings.",
  },
  {
    q: "Why does Android ask about unknown apps?",
    a: "Prep Time is installed from the APK on GitHub, not from an app store, so Android asks once whether your browser or file manager may install apps.",
  },
  {
    q: "I have version 1.0. How do I update?",
    a: `Install ${VERSION} the same way. It updates in place and keeps your debates.`,
  },
  {
    q: "Do I need the app to use the Discord bot?",
    a: "No. The bot runs on its own and keeps its own templates for each server. You host it yourself on any always-on machine with Node.js 22.9 or newer.",
  },
];

export function Faq() {
  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-head" data-reveal>
          <h2 id="faq-title">Before you install</h2>
          <p>Short answers to the things people ask first.</p>
        </div>
        <div className="faq-list">
          {questions.map((item) => (
            <details key={item.q} data-reveal>
              <summary>
                <span>{item.q}</span>
                <ChevronDown size={18} strokeWidth={2} aria-hidden="true" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
