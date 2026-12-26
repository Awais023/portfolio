import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { getProfile } from "@/data";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const description = profile.shortBio;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${profile.fullName} | ${profile.headline}`,
      template: `%s | ${profile.fullName}`,
    },
    description,
    openGraph: {
      type: "website",
      siteName: profile.fullName,
      title: `${profile.fullName} | ${profile.headline}`,
      description,
      ...(profile.avatarUrl ? { images: [profile.avatarUrl] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${profile.fullName} | ${profile.headline}`,
      description,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${display.variable}`}
    >
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
