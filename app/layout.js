import './globals.css';

export const metadata = {
  title: 'CineLista - Catálogo de Filmes e Séries',
  description: 'Mini projeto Web III - FAETERJ Barra Mansa',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
