import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { URLS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service · Prep Time",
  description: "Terms for using the Prep Time Android app and Discord bot.",
};

export default function Terms() {
  return (
    <Legal title="Terms of Service" updated="30 November 2026">
      <p>
        These terms cover the Prep Time Android app and the Prep Time Discord bot run by Mahtamun Hoque Fahim. By
        installing the app, adding the bot to a server, or using either, you agree to them.
      </p>

      <h2>Using Prep Time</h2>
      <ul>
        <li>The app and the bot are free.</li>
        <li>
          On Discord, follow Discord&apos;s <a href="https://discord.com/terms">Terms of Service</a> and{" "}
          <a href="https://discord.com/guidelines">Community Guidelines</a>.
        </li>
        <li>
          Do not abuse the bot: no spamming commands or buttons, no attempts to break, overload or exploit it, and no
          template names that are hateful, harassing or illegal.
        </li>
        <li>Server admins decide who can use the bot in their server.</li>
      </ul>

      <h2>No guarantees</h2>
      <p>
        Prep Time is provided &quot;as is&quot;, without warranty of any kind. The bot can go offline, lose a running
        round, or change at any time. Do not rely on it for anything where a missed bell causes real harm. Keep a backup
        timer for important rounds.
      </p>

      <h2>Liability</h2>
      <p>
        To the extent the law allows, Mahtamun Hoque Fahim is not liable for any loss or damage from using or not being
        able to use Prep Time.
      </p>

      <h2>Ending access</h2>
      <p>
        The bot can be removed from any server, and access can be blocked, for anyone who breaks these terms. You can
        stop using it at any time by removing it from your server or uninstalling the app.
      </p>

      <h2>Code</h2>
      <p>
        The source code of the app, the bot and this site is open under the MIT License. These terms cover the copies run
        by Mahtamun Hoque Fahim, not copies others host.
      </p>

      <h2>Privacy</h2>
      <p>
        See the <a href="/privacy/">Privacy Policy</a>.
      </p>

      <h2>Changes</h2>
      <p>If these terms change, the new version is posted here with a new date. Using Prep Time after that means you accept the new terms.</p>

      <h2>Contact</h2>
      <p>
        Questions: open an issue on <a href={`${URLS.botRepo}/issues`}>GitHub</a>.
      </p>
    </Legal>
  );
}
