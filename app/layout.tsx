import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "bugen — AI Animation Studio", description: "Turn your stories into animated worlds. Introducing Bugverse." };
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
 return <html lang="en"><body>{children}</body></html>;
}