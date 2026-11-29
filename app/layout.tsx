import type { Metadata, Viewport } from "next";
import "@fontsource/google-sans/400.css";
import "@fontsource/google-sans/500.css";
import "@fontsource/google-sans/600.css";
import Script from "next/script";
import "./globals.css";

const title = "Prep Time: a debate timekeeper with a bell the room can hear";
const description =
  "Set up a round once, press Start for each speaker, and Prep Time rings a bell the whole room can hear. Free Android app, and a Discord bot for online debates.";

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL once the site has a domain.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title,
  description,
  applicationName: "Prep Time",
  keywords: ["debate timer", "debate timekeeper", "BP debate", "AP debate", "speech timer", "Discord timer bot"],
  authors: [{ name: "Mahtamun Hoque Fahim", url: "https://github.com/mahtamun-hoque-fahim" }],
  openGraph: { title, description, type: "website", siteName: "Prep Time", images: ["/launch.jpg"] },
  twitter: { card: "summary", title, description },
  icons: { icon: "/icon.svg" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Hide reveal targets before first paint; un-hide if the scripts never run. */}
        <Script
          id="fx"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('fx');setTimeout(function(){if(!window.__fx)d.classList.remove('fx')},3000)}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
