import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Jobistan - Launch Your Global Tech Career",
    template: "%s | Jobistan",
  },
  description: "The only job board dedicated to Interns and Junior Developers. Get hired by verified global companies without the spam. Find remote, full-time, and internship opportunities.",
  keywords: [
    "job portal",
    "junior developer jobs",
    "internships",
    "tech careers",
    "remote jobs",
    "entry level software engineer",
    "Jobistan",
    "hiring",
    "recruitment"
  ],
  authors: [{ name: "Jobistan Team" }],
  creator: "Jobistan",
  publisher: "Jobistan",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jobistan.com",
    title: "Jobistan - Launch Your Global Tech Career",
    description: "The premier platform for interns and junior developers to find verified global opportunities.",
    siteName: "Jobistan",
    images: [
      {
        url: "/favicon.png", // Using favicon as fallback OG image for now
        width: 800,
        height: 600,
        alt: "Jobistan Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jobistan - Find Your Dream Job",
    description: "Connect with top companies hiring for internships and junior roles.",
    images: ["/favicon.png"],
    creator: "@jobistan",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${plusJakartaSans.variable} antialiased`}
      >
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
