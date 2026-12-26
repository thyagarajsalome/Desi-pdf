import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/context/ToastContext";

const plusJakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"],
  variable: "--font-plus-jakarta"
});

export const metadata = {
  metadataBase: new URL("https://www.convertpdftojpg.in"),
  title: {
    default: "Convert PDF to JPG Online Free - PDF, Image & Exam Tools | DesiPDF",
    template: "%s | DesiPDF",
  },
  description:
    "Convert PDF to JPG, compress PDFs, resize SSC/UPSC/IBPS exam photos to 20KB-50KB, and unlock e-Aadhaar PDFs securely in your browser. 100% free & private.",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.convertpdftojpg.in",
    siteName: "DesiPDF",
    title: "Convert PDF to JPG Online Free - PDF, Image & Exam Tools | DesiPDF",
    description:
      "Free, privacy-first browser tools for PDF to JPG conversion, PDF compression, SSC/UPSC/IBPS photo resizing, and Aadhaar/PAN utilities.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convert PDF to JPG Online Free - PDF, Image & Exam Tools | DesiPDF",
    description:
      "100% browser-based PDF, image, and Indian exam form tools. Zero server uploads.",
  },
  verification: {
    google: "eIGuoLHf4b-3BLZA7nzDjmk39z12c7ICZQcmt4RVkYU",
    other: {
      "msvalidate.01": "7BE3F5092496F607BD8EB7753CD93E8C",
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.svg",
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

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${plusJakarta.className} h-full antialiased`}>
      <head>
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
        <script dangerouslySetInnerHTML={{
          __html: `
            try {
              if (localStorage.getItem('theme') === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                document.documentElement.classList.add('dark');
              } else {
                document.documentElement.classList.remove('dark');
              }
            } catch (_) {}
          `
        }} />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-gray-50 dark:bg-[#09090b] text-gray-900 dark:text-gray-100 transition-colors duration-300">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://www.convertpdftojpg.in/#website",
                  url: "https://www.convertpdftojpg.in",
                  name: "DesiPDF",
                  description:
                    "Free client-side PDF, image, and Indian government exam form tools.",
                },
                {
                  "@type": "Organization",
                  "@id": "https://www.convertpdftojpg.in/#organization",
                  name: "DesiPDF",
                  url: "https://www.convertpdftojpg.in",
                  logo: "https://www.convertpdftojpg.in/icon.svg",
                },
              ],
            }),
          }}
        />
        <ThemeProvider>
          <AuthProvider>
            <ToastProvider>
              <Navbar />
              <main className="flex-grow flex flex-col">
                {children}
              </main>
              <Footer />
            </ToastProvider>
          </AuthProvider>
        </ThemeProvider>
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-PJK4JTL7"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-025JBB095N');
          `}
        </Script>
      </body>
    </html>
  );
}
