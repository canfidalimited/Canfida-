// app/page.tsx
import Navbar from './components/Navbar';
import HeroSection from './components/Hero';
import { Metadata } from 'next';

// SEO Metadata for App Router
export const metadata: Metadata = {
  title: 'Systems | We Reimagine Tomorrow - Driving Transformative Change',
  description: 'Driving growth and molding the future through transformative change. Explore our services, industries, and investor insights.',
  openGraph: {
    title: 'Systems | Reimagining Tomorrow',
    description: 'Driving growth and molding the future through transformative change.',
  },
  // Add other tags like canonical, keywords, etc.
};

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        {/* Rest of your page content */}
      </main>
    </div>
  );
}