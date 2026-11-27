import "./globals.css";

export const metadata = {
  title: "Christian Ondukola — Portfolio",
  description:
    "Portfolio professionnel de Christian Ondukola : UX/UI design, technologies, SaaS et philosophie politique.",
  metadataBase: new URL("https://www.christianondukola.com"),
  openGraph: {
    title: "Christian Ondukola — Portfolio",
    description: "Technologie, design et philosophie politique.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
