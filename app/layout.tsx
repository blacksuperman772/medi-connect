import type { Metadata, Viewport } from "next";
import LanguageProvider from "./context/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: "MediConnect — Healthcare, Connected.",
  description:
    "Instant care, from anywhere. Talk to Dio, consult verified doctors, and get genuine medicine delivered.",
  manifest: "/manifest.webmanifest",
  applicationName: "MediConnect",
  appleWebApp: {
    capable: true,
    title: "MediConnect",
    // Lets the app paint under the status bar, which is what makes an
    // installed PWA read as a real iOS app rather than a web page.
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Required for env(safe-area-inset-*) to report real values on iPhone.
  viewportFit: "cover",
  // Zoom stays enabled on purpose: disabling it fails WCAG 1.4.4, and the
  // 16px inputs already stop Safari auto-zooming on focus.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen bg-white text-ink">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
