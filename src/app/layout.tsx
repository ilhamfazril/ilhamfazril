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

const SITE_URL = 'https://www.ilhamfazril.my.id';
const SITE_TITLE = 'Ilham Fazril — Web Developer & Software Engineer';
const SITE_DESCRIPTION =
  'Portofolio resmi Ilham Fazril, Web Developer & Software Engineer dari Cimahi. Jelajahi keahlian pemrograman web, riwayat pendidikan, dan kontak resmi.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'Ilham Fazril',
    'ilhamfazril',
    'www.ilhamfazril.my.id',
    'Web Developer Cimahi',
    'Software Engineer',
    'Web Programming',
    'SMK Pusdikhubad Cimahi',
    'Rekayasa Perangkat Lunak',
  ],
  authors: [{ name: 'Ilham Fazril', url: `${SITE_URL}/` }],
  creator: 'Ilham Fazril',
  publisher: 'Ilham Fazril',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  verification: {
    google: 'JIuRwhZ93Nhidw3RA2ROMOUkwet_tqwqbvXQKh98msk',
  },
  icons: {
    icon: [
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-192x192.png', sizes: '192x192', type: 'image/png' },
    ],
    shortcut: ['/favicon-48x48.png'],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    url: `${SITE_URL}/`,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: 'Ilham Fazril — ilham.dev',
    locale: 'id_ID',
    images: [
      {
        url: '/assets/aistudio/1795012435733_3b2cfe7e.jpg',
        width: 2048,
        height: 2048,
        alt: 'Ilham Fazril — Web Developer & Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/assets/aistudio/1795012435733_3b2cfe7e.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Ilham Fazril',
      alternateName: ['ilham.dev', '@itzz.hamzzz'],
      jobTitle: 'Web Developer & Software Engineer',
      description: SITE_DESCRIPTION,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/assets/aistudio/1795012435733_3b2cfe7e.jpg`,
      sameAs: [
        'https://www.instagram.com/itzz.hamzzz?knvt=MWZqYzUwYng4ODUyMg==',
      ],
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
        'TypeScript',
        'React',
        'Next.js',
        'PHP',
        'Laravel',
        'MySQL',
        'PostgreSQL',
        'Web NFC',
      ],
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      mainEntity: {
        '@id': `${SITE_URL}/#person`,
      },
      inLanguage: 'id-ID',
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'Ilham Fazril — ilham.dev',
      publisher: {
        '@id': `${SITE_URL}/#person`,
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
