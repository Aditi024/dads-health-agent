import type { Metadata, Viewport } from "next";
import "@/lib/fontawesome";
import "./globals.css";
import BottomNav from "@/components/BottomNav";
import ServiceWorkerRegistration from "@/components/ServiceWorkerRegistration";
import OnboardingGuard from "@/components/OnboardingGuard";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

export const metadata: Metadata = {
  title: "Hitesh's Health Agent",
  description: "Your daily health companion for diabetes remission support, heart health, and wellness.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Hitesh's Health",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#2E7D32",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
      </head>
      <body className="antialiased max-w-lg mx-auto">
        <ServiceWorkerRegistration />
        <OnboardingGuard>
          <main className="px-4 pt-4 pb-24 min-h-screen">
            {children}
          </main>
          <BottomNav />
        </OnboardingGuard>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
