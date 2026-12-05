import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { AmbientBackground } from "@/components/global/AmbientBackground";
import { Footer } from "@/components/global/Footer";
import { PageTransition } from "@/components/global/PageTransition";
import { ThemeProvider } from "@/components/global/ThemeProvider";
import { Navbar } from "@/components/navigation/Navbar";
import { getActiveSocialLinks, getProfileData } from "@/lib/data";
import { buildBaseMetadata } from "@/lib/metadata";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = buildBaseMetadata();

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
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-ink font-sans">
        <ThemeProvider>
          <AmbientBackground />
          <div className="grain-overlay" aria-hidden="true" />
          <div className="relative z-10 flex min-h-screen flex-col">
            <Navbar
              wordmark={profile.wordmark}
              nickname={profile.nickname}
              cvPath={profile.cvPath}
            />
            <main className="flex flex-1 flex-col pt-[var(--nav-height)]">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer profile={profile} socialLinks={socialLinks} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
