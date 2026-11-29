import { ArrowRight } from "lucide-react";
import { DownloadButton } from "./DownloadButton";
import { APK, APK_SIZE, URLS } from "@/lib/site";

const steps = [
  { title: "Download the APK", body: `Open the download link on your Android phone. ${APK}, ${APK_SIZE}.` },
  { title: "Allow and install", body: "If Android asks, allow your browser or file manager to install unknown apps, then tap Install." },
  { title: "Allow notifications", body: "Open Prep Time and tap Allow. That is what shows the countdown pill." },
];

export function Install() {
  return (
    <section className="install" id="install" aria-labelledby="install-title">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 id="install-title">Install in a minute</h2>
          <p>Prep Time comes as an APK from GitHub.</p>
        </div>
        <ol className="steps">
          {steps.map((s, i) => (
            <li key={s.title} className="step-card" data-reveal={String(i)}>
              <span className="step-num">0{i + 1}</span>
              <span className="step-title">{s.title}</span>
              <span className="step-body">{s.body}</span>
            </li>
          ))}
        </ol>
        <div className="install-actions" data-reveal>
          <DownloadButton className="btn-lg" />
          <a className="link-arrow" href={URLS.appRepo} target="_blank" rel="noreferrer">
            Source on GitHub
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
