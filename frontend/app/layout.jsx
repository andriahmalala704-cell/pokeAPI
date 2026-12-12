import "./globals.css";
import "./App.css";

export const metadata = {
  title: "Pokémon",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
