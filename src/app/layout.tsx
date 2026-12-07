import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Hanken_Grotesk,
  IBM_Plex_Mono,
} from "next/font/google";
import { AmbientBackground } from "@/components/global/AmbientBackground";
import { Footer } from "@/components/global/Footer";
import { InitialLoader } from "@/components/global/InitialLoader";
import { PageTransition } from "@/components/global/PageTransition";
import { ThemeProvider } from "@/components/global/ThemeProvider";
import { Navbar } from "@/components/navigation/Navbar";
import { getActiveSocialLinks, getProfileData } from "@/lib/data";
import { buildBaseMetadata } from "@/lib/metadata";
import "./globals.css";

const hankenGrotesk = Hanken_Grotesk({
  variable: "--font-body-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-tech-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const bricolageGrotesque = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = buildBaseMetadata();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem("davin-theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    var resolved = stored === "light" || stored === "dark" ? stored : (prefersDark ? "dark" : "light");
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(resolved);
    document.documentElement.style.colorScheme = resolved;
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const profile = getProfileData();
  const socialLinks = getActiveSocialLinks();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${hankenGrotesk.variable} ${ibmPlexMono.variable} ${bricolageGrotesque.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col overflow-x-clip bg-surface text-ink font-sans">
        <ThemeProvider>
          <InitialLoader
            wordmark={profile.wordmark}
            fullName={profile.fullName || profile.nickname}
            tagline={profile.tagline}
          />
          <AmbientBackground />
          <div className="grain-overlay" aria-hidden="true" />
          <div className="relative z-10 flex min-h-screen w-full max-w-full flex-col overflow-x-clip">
            <Suspense fallback={<div className="h-[var(--nav-height)]" />}>
              <Navbar
                wordmark={profile.wordmark}
                nickname={profile.nickname}
                cvPath={profile.cvPath}
              />
            </Suspense>
            <main className="flex w-full min-w-0 flex-1 flex-col pt-[var(--nav-height)]">
              <Suspense
                fallback={<div className="flex flex-1 flex-col">{children}</div>}
              >
                <PageTransition>{children}</PageTransition>
              </Suspense>
            </main>
            <Footer profile={profile} socialLinks={socialLinks} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
