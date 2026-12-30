import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MindStack — Make room for what matters",
  description: "A calmer way to collect ideas, learn deeply, and keep moving.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
