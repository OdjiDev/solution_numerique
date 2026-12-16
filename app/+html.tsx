import { useServerDocumentContext } from 'expo-router/html';
import type { ReactNode } from 'react';

const TITLE = 'Solution Numérique — Développement Web & Applications Métier';
const DESCRIPTION =
  "Solution Numérique : conception et développement d'applications web et mobiles sur mesure — gestion scolaire, stock, e-learning, santé, ventes et IA. Spring Boot, Django, FastAPI, NestJS, Laravel, React, React Native, Flutter.";

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Solution Numérique',
  url: 'https://numeriquesolution.com',
  logo: 'https://numeriquesolution.com/og-image.png',
  description:
    "Développement d'applications web et mobiles métier sur mesure — gestion scolaire, stock, e-learning, santé, ventes, IA et data.",
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bamako',
    addressCountry: 'ML',
  },
  telephone: '+22377915103',
  email: 'contact@numeriquesolution.com',
  areaServed: { '@type': 'Country', name: 'Mali' },
  sameAs: [
    'https://github.com/OdjiDev',
    'https://collegeroyal.ml',
    'https://stock.numeriquesolution.com',
    'https://ecole.numeriquesolution.com',
    'https://elearning.numeriquesolution.com',
  ],
  makesOffer: [
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Applications Web Métier' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Applications Mobiles Flutter & React Native' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'API & Backend Spring Boot, Django, FastAPI, NestJS, Laravel' } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Intelligence artificielle & Data (RAG, Machine Learning)' } },
  ],
};

export default function Root({ children }: { children: ReactNode }) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } =
    useServerDocumentContext();

  return (
    <html lang="fr" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, shrink-to-fit=no, viewport-fit=cover"
        />
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta
          name="keywords"
          content="développement web, application mobile, React Native, Spring Boot, Angular, Flutter, Django, FastAPI, Laravel, NestJS, IA, RAG, Bamako, Mali"
        />
        <meta name="theme-color" content="#FFFFFF" />
        <meta name="author" content="Solution Numérique" />

        <link rel="canonical" href="https://numeriquesolution.com/" />

        {/* Open Graph */}
        <meta property="og:title" content="Solution Numérique — Créateur de solutions digitales" />
        <meta
          property="og:description"
          content="Applications web et mobiles métier sur mesure. Du concept à la production."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://numeriquesolution.com/" />
        <meta property="og:site_name" content="Solution Numérique" />
        <meta property="og:image" content="https://numeriquesolution.com/og-image.png" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:locale" content="fr_FR" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Solution Numérique — Créateur de solutions digitales" />
        <meta
          name="twitter:description"
          content="Applications web et mobiles métier sur mesure. Du concept à la production."
        />
        <meta name="twitter:image" content="https://numeriquesolution.com/og-image.png" />

        {/* Polices */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />

        <style
          dangerouslySetInnerHTML={{
            __html: `
              html, body, #root { min-height: 100%; height: auto; }
              html { scroll-behavior: smooth; }
              body { margin: 0; overflow-x: hidden; overflow-y: auto; background-color: #FFFFFF; color: #161B22; -webkit-font-smoothing: antialiased; }
              #root { display: flex; flex-direction: column; }
              #root > div { flex: 1; }
              * { box-sizing: border-box; }
              ::selection { background: #D6E4F5; color: #161B22; }
              ::-webkit-scrollbar { width: 10px; }
              ::-webkit-scrollbar-track { background: #F6F7F9; }
              ::-webkit-scrollbar-thumb { background: #C9D0D9; border-radius: 6px; }
            `,
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {headNodes}
      </head>
      <body {...bodyAttributes}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
