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
  'Ilham Fazril adalah Web Developer & Software Engineer asal Cimahi, lulusan RPL SMK Pusdikhubad Cimahi, pengembang IlhamGPT dan sistem informasi web.';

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
      givenName: 'Ilham',
      familyName: 'Fazril',
      alternateName: ['ilham.dev', '@itzz.hamzzz', 'Ilham Fazril Cimahi'],
      jobTitle: 'Web Developer & Software Engineer',
      hasOccupation: {
        '@type': 'Occupation',
        name: 'Web Developer & Software Engineer',
        occupationLocation: {
          '@type': 'City',
          name: 'Cimahi, Jawa Barat, Indonesia',
        },
      },
      description: SITE_DESCRIPTION,
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/assets/aistudio/1795012435733_3b2cfe7e.jpg`,
      sameAs: [
        'https://www.instagram.com/itzz.hamzzz?knvt=MWZqYzUwYng4ODUyMg==',
        'https://www.tiktok.com/@ilham.dev',
        'https://ilham-gpt.vercel.app/',
        'https://ilhamboost.vercel.app',
        'https://ilhamdirectory.my.id',
        'https://ilhamgames.vercel.app',
        'https://ilhamnasa.vercel.app',
        'https://ilhammovie.vercel.app',
        'https://ilhambooks.vercel.app',
        'https://ilhamresep.vercel.app',
        'https://ilhammuseum.vercel.app',
      ],
      alumniOf: [
        {
          '@type': 'EducationalOrganization',
          name: 'SMK Pusdikhubad Cimahi',
        },
        {
          '@type': 'EducationalOrganization',
          name: 'SMPN 16 Cimahi',
        },
        {
          '@type': 'EducationalOrganization',
          name: 'SDN Cigugur Tengah Mandiri 1',
        },
      ],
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
        'HTML5',
        'CSS3',
        'JavaScript',
        'TypeScript',
        'React',
        'Next.js',
        'Tailwind CSS',
        'PHP',
        'Laravel',
        'Node.js',
        'Python',
        'MySQL',
        'PostgreSQL',
        'Supabase',
        'Firebase',
        'Web NFC',
        'Git & GitHub',
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#ilhamgpt`,
      name: 'IlhamGPT',
      url: 'https://ilham-gpt.vercel.app/',
      applicationCategory: 'AI Web Application',
      operatingSystem: 'Web Browser',
      author: {
        '@id': `${SITE_URL}/#person`,
      },
      creator: {
        '@id': `${SITE_URL}/#person`,
      },
      description:
        'Aplikasi web asisten percakapan berbasis AI yang dikembangkan oleh Ilham Fazril menggunakan Next.js, TypeScript, Tailwind CSS, PostgreSQL, Firebase Auth, dan Gemini API.',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#ilhamboost`,
      name: 'IlhamBoost',
      url: 'https://ilhamboost.vercel.app',
      applicationCategory: 'WebApplication',
      operatingSystem: 'Web Browser',
      author: {
        '@id': `${SITE_URL}/#person`,
      },
      creator: {
        '@id': `${SITE_URL}/#person`,
      },
      description:
        'Portal resmi pendaftaran profil terkurasi agar identitas, karya, dan profesi tampil di pencarian Google melalui IlhamDirectory dan terhubung ke IlhamGPT, lengkap dengan sistem kunci akses serta panel moderasi admin.',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#ilhamdirectory`,
      name: 'IlhamDirectory',
      url: 'https://ilhamdirectory.my.id',
      applicationCategory: 'WebApplication',
      operatingSystem: 'Web Browser',
      author: {
        '@id': `${SITE_URL}/#person`,
      },
      creator: {
        '@id': `${SITE_URL}/#person`,
      },
      description:
        'Direktori profil publik terkurasi untuk menemukan profil profesional, kreator, dan talenta digital di Indonesia yang ramah SEO dan menyediakan REST API publik terhubung real-time ke IlhamGPT.',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#ilhamgames`,
      name: 'IlhamGames',
      url: 'https://ilhamgames.vercel.app',
      applicationCategory: 'GameApplication',
      operatingSystem: 'Web Browser',
      author: {
        '@id': `${SITE_URL}/#person`,
      },
      creator: {
        '@id': `${SITE_URL}/#person`,
      },
      description:
        'Portal game instan berbasis web dengan 55.000+ koleksi game lintas perangkat yang dapat dimainkan langsung dari browser tanpa instalasi. Mendukung filter perangkat & kategori, mode Mabar Online/Offline, layar penuh, sinkronisasi progres via Google, serta instalasi PWA.',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#ilhamnasa`,
      name: 'IlhamNASA',
      url: 'https://ilhamnasa.vercel.app',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web Browser',
      author: {
        '@id': `${SITE_URL}/#person`,
      },
      creator: {
        '@id': `${SITE_URL}/#person`,
      },
      description:
        'Observatorium digital interaktif dengan simulasi Tata Surya 3D waktu nyata, Radar Asteroid NEO, arsip foto/video misi resmi NASA, dan mesin waktu Foto Kosmos harian. Mendukung mode dwibahasa dengan terjemahan otomatis serta instalasi PWA.',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#ilhammovie`,
      name: 'IlhamMovie',
      url: 'https://ilhammovie.vercel.app',
      applicationCategory: 'EntertainmentApplication',
      operatingSystem: 'Web Browser',
      author: {
        '@id': `${SITE_URL}/#person`,
      },
      creator: {
        '@id': `${SITE_URL}/#person`,
      },
      description:
        'Platform katalog film, serial TV, dan trailer resmi berbasis TMDB dengan tab Nonton berisi 12.000+ judul legal YouTube, fitur pencarian cepat, filter genre, serta sinkronisasi Watchlist, favorit, dan riwayat tontonan lintas perangkat sebagai PWA.',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#ilhambooks`,
      name: 'IlhamBooks',
      url: 'https://ilhambooks.vercel.app',
      applicationCategory: 'ReferenceApplication',
      operatingSystem: 'Web Browser',
      author: {
        '@id': `${SITE_URL}/#person`,
      },
      creator: {
        '@id': `${SITE_URL}/#person`,
      },
      description:
        'Platform perpustakaan digital gratis yang menghimpun 88.000+ buku Indonesia & dunia dari berbagai arsip legal. Dilengkapi pengalaman baca bergaya buku fisik, fitur suara bacaan, baca offline, fitur unduh, sinkronisasi akun cloud, serta dukungan instalasi aplikasi (PWA).',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#ilhamresep`,
      name: 'IlhamResep',
      url: 'https://ilhamresep.vercel.app',
      applicationCategory: 'LifestyleApplication',
      operatingSystem: 'Web Browser',
      author: {
        '@id': `${SITE_URL}/#person`,
      },
      creator: {
        '@id': `${SITE_URL}/#person`,
      },
      description:
        'Platform resep modern untuk menjelajahi 10.000+ masakan Nusantara dan dunia, lengkap dengan Mode Masak bertimer, kalkulator porsi, asisten dapur AI, serta dukungan PWA dan autentikasi Google.',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE_URL}/#ilhammuseum`,
      name: 'IlhamMuseum',
      url: 'https://ilhammuseum.vercel.app',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web Browser',
      author: {
        '@id': `${SITE_URL}/#person`,
      },
      creator: {
        '@id': `${SITE_URL}/#person`,
      },
      description:
        'Galeri museum digital interaktif untuk menjelajahi ratusan ribu karya seni, artefak Nusantara, dan sejarah dunia secara kuratorial. Dilengkapi linimasa era, fitur deep zoom, panduan suara Bahasa Indonesia, unduhan resolusi tinggi, serta dukungan aplikasi PWA dengan dua tema galeri.',
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: SITE_TITLE,
      dateModified: '2026-12-31',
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
