import type { Metadata, Viewport } from 'next';
import '../index.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f8fafc' },
    { media: '(prefers-color-scheme: dark)', color: '#09090b' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://ilhamfazril.my.id'),
  title: 'Ilham Fazril — Web Developer & Software Engineer',
  description:
    'Portofolio resmi Ilham Fazril — Web Developer, Web Programmer, dan Software Engineer dari Cimahi, Jawa Barat.',
  keywords: [
    'Ilham Fazril',
    'Web Developer',
    'Web Programming',
    'Software Engineer',
    'Web Developer Cimahi',
    'SMK Pusdikhubad Cimahi',
    'ilhamfazril.my.id',
  ],
  authors: [{ name: 'Ilham Fazril', url: 'https://ilhamfazril.my.id' }],
  creator: 'Ilham Fazril',
  publisher: 'Ilham Fazril',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://ilhamfazril.my.id/',
  },
  openGraph: {
    type: 'website',
    url: 'https://ilhamfazril.my.id/',
    title: 'Ilham Fazril — Web Developer & Software Engineer',
    description:
      'Portofolio resmi Ilham Fazril — Web Developer, Web Programmer, dan Software Engineer dari Cimahi, Jawa Barat.',
    siteName: 'ilham.dev',
    locale: 'id_ID',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ilham Fazril — Web Developer & Software Engineer',
    description:
      'Portofolio resmi Ilham Fazril — Web Developer, Web Programmer, dan Software Engineer.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://ilhamfazril.my.id/#person',
      name: 'Ilham Fazril',
      jobTitle: 'Web Developer & Software Engineer',
      url: 'https://ilhamfazril.my.id/',
      alumniOf: {
        '@type': 'EducationalOrganization',
        name: 'SMK Pusdikhubad Cimahi',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Cimahi',
        addressRegion: 'Jawa Barat',
        addressCountry: 'ID',
      },
      knowsAbout: [
        'Web Development',
        'Web Programming',
        'Software Engineering',
        'Next.js',
        'React',
        'TypeScript',
        'PHP',
        'SQL Databases',
        'Web NFC',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://ilhamfazril.my.id/#website',
      url: 'https://ilhamfazril.my.id/',
      name: 'Ilham Fazril — Web Developer & Software Engineer',
      publisher: {
        '@id': 'https://ilhamfazril.my.id/#person',
      },
      inLanguage: 'id-ID',
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head />
      <body
        className="bg-[#f8fafc] text-[#111827] dark:bg-[#09090b] dark:text-slate-100 antialiased selection:bg-[#2563eb] selection:text-white min-h-screen transition-colors duration-300"
        suppressHydrationWarning
      >
        <script
          key="schema-jsonld"
          id="schema-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
