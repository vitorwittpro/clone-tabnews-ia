import "./globals.css";

export const metadata = {
  title: "TabNews em construção",
  description: "Estamos reconstruindo o TabNews.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
