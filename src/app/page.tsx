'use client';

import dynamic from 'next/dynamic';

const PortfolioApp = dynamic(() => import('../App'), {
  ssr: false,
  loading: () => (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#09090b]" />
  ),
});

export default function HomePage() {
  return <PortfolioApp />;
}
