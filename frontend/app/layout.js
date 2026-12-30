import "./globals.css";

export const metadata = {
  title: "Mindstack — Your Mind, Organized.",
  description: "A calm place for your notes, ideas, links, events, and the details you want to remember.",
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
