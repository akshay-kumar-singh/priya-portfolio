import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";
import MotionProvider from "./components/MotionProvider";
import { site } from "./data/site";
import "./globals.css";

const body = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const display = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-display", display: "swap" });

// Netlify sets URL to the site's address during its build, so share cards point at the live site.
const siteUrl = process.env.URL || "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: `${site.name} — ${site.role}`,
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    url: siteUrl,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#f7f9fc",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="font-sans antialiased">
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: "#ffffff",
              color: "#0f1b33",
              border: "1px solid #e2e8f0",
              borderRadius: "0.75rem",
              fontSize: "0.875rem",
            },
          }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
