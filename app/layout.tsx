import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bugen-sena-koses-projects.vercel.app"),
  title: "bugen — AI Animation Studio",
  description: "Turn your stories into animated worlds. Introducing Bugverse.",
  openGraph: { title: "bugen — We don't fix bugs. We create them.", description: "Turn your funniest stories into animated worlds.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
