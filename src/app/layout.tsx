import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Aasif Interior Designer & Decorator | Luxury Residential & Commercial Spaces',
  description: 'Premium interior design and space planning solutions in Meerut, UP since 2008. Specializing in bespoke luxury residential, workspace optimization, custom modular kitchens, and PVC false ceilings.',
  keywords: 'interior design Meerut, luxury decorator, modular kitchen designer, space planning UP, commercial showroom interiors, false ceilings, bespoke furniture',
  authors: [{ name: 'Aasif Interior Team' }],
  creator: 'Aasif Interior Designer & Decorator',
  publisher: 'Aasif Interior Designer & Decorator',
  openGraph: {
    title: 'Aasif Interior Designer & Decorator | Luxury Architectural Interiors',
    description: 'Transforming architectural spaces into luxury experiences in Meerut, Uttar Pradesh. Browse custom portfolios and book your private design consultation today.',
    url: 'http://www.aasifinterior.com',
    siteName: 'Aasif Interior Designer & Decorator',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Bespoke Modern Luxury Living Room by Aasif Interior',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-luxury-dark text-white">
        {children}
      </body>
    </html>
  );
}
