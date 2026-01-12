import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { ThemeToggle } from "@/components/ThemeToggle";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Botify - AI-Powered Chatbot Platform",
  description: "Build, train, and deploy AI-powered chatbots with our no-code platform. Create amazing conversational experiences for your business.",
  keywords: ["chatbot", "AI", "conversational AI", "no-code", "bot builder", "customer support"],
  authors: [{ name: "Botify Team" }],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://botify.example.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: 'Botify',
    title: 'Botify - AI-Powered Chatbot Platform',
    description: 'Build, train, and deploy AI-powered chatbots with our no-code platform.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Botify - AI-Powered Chatbot Platform',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Botify - AI-Powered Chatbot Platform',
    description: 'Build, train, and deploy AI-powered chatbots with our no-code platform.',
    images: ['/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} light`}
      suppressHydrationWarning
    >
      <body className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <ThemeProvider>
          <SmoothScroll>
            <div className="fixed top-4 right-4 z-50">
              <ThemeToggle />
            </div>
            {children}
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
