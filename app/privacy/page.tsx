import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { URLS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy · Prep Time",
  description: "What the Prep Time Android app and Discord bot store, and how to delete it.",
};

export default function Privacy() {
  return (
    <Legal title="Privacy Policy" updated="30 November 2026">
      <p>
        This policy covers the Prep Time Android app and the Prep Time Discord bot, both made by Mahtamun Hoque Fahim.
        It explains what each one stores, why, and how to get it deleted.
      </p>

      <h2>Android app</h2>
      <ul>
        <li>Your templates and settings are saved only on your phone. They are never sent anywhere.</li>
        <li>
          The app checks GitHub for a newer version. That request goes to GitHub, which sees your IP address like any
          website does. No other data is sent.
        </li>
        <li>No account, analytics, tracking or ads.</li>
        <li>Uninstalling the app deletes everything it saved.</li>
      </ul>

      <h2>Discord bot: what it stores</h2>
      <p>
        When someone saves a template with <code>/template create</code> or <code>/template edit</code>, the bot stores
        the server (guild) ID and the template&apos;s name, number of speakers, speech length and bell times. That is all
        it saves to disk. It does not store user IDs, usernames, messages or audio.
      </p>

      <h2>Discord bot: what it uses only while a round runs</h2>
      <ul>
        <li>The user ID of the person who started the round, to decide who can press the buttons.</li>
        <li>The channel IDs and the timer message it posts.</li>
        <li>The timer state: who is speaking, time left, overtime.</li>
      </ul>
      <p>
        This is kept in memory and is gone when the round ends or the bot restarts. When someone presses a button, the
        bot checks their roles and permissions (Manage Server, a role named Timekeeper) for that one press and does not
        save them.
      </p>

      <h2>What the bot does not do</h2>
      <ul>
        <li>It does not read messages. It does not have the Message Content intent.</li>
        <li>It does not listen to or record voice. It only plays bell sounds into the voice channel.</li>
        <li>It does not use analytics, tracking or ads.</li>
        <li>It does not sell or share data with anyone.</li>
      </ul>

      <h2>Where bot data is kept and for how long</h2>
      <p>
        Templates are kept in a file on the server that hosts the bot. They stay until someone deletes them with{" "}
        <code>/template delete</code>. Removing the bot from a server does not delete that server&apos;s templates on its
        own; ask for that as described below. Error logs on the host can contain error messages from Discord. They are
        used only to fix bugs.
      </p>

      <h2>Deleting your data</h2>
      <ul>
        <li>
          Delete one template: <code>/template delete name</code>.
        </li>
        <li>
          Delete all of a server&apos;s templates: open an issue on the{" "}
          <a href={`${URLS.botRepo}/issues`}>bot&apos;s GitHub</a> with the server ID. They are deleted within 30 days.
        </li>
      </ul>

      <h2>Discord</h2>
      <p>
        The bot runs on Discord, so Discord&apos;s own <a href="https://discord.com/privacy">Privacy Policy</a> also
        applies to everything you do there.
      </p>

      <h2>Self-hosted copies</h2>
      <p>
        The bot&apos;s code is open source and anyone can run their own copy. This policy covers only the copy run by
        Mahtamun Hoque Fahim. Whoever runs another copy is responsible for its data.
      </p>

      <h2>Children</h2>
      <p>Discord requires users to be at least 13, or older where local law says so. The bot is meant for the same users.</p>

      <h2>Changes</h2>
      <p>If this policy changes, the new version is posted here with a new date.</p>

      <h2>Contact</h2>
      <p>
        Questions: open an issue on <a href={`${URLS.botRepo}/issues`}>GitHub</a>.
      </p>
    </Legal>
  );
}
