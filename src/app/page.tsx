'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import SmoothScrollProvider from '@/components/layout/SmoothScrollProvider';
import ScrollProgress from '@/components/ui/ScrollProgress';
import LoadingScreen from '@/components/ui/LoadingScreen';

const HeroSection = dynamic(() => import('@/components/sections/HeroSection'), { ssr: false });
const SpecsSection = dynamic(() => import('@/components/sections/SpecsSection'));
const ProductViewerSection = dynamic(() => import('@/components/sections/ProductViewerSection'), { ssr: false });
const ExplodedSection = dynamic(() => import('@/components/sections/ExplodedSection'), { ssr: false });
const SensorSection = dynamic(() => import('@/components/sections/SensorSection'));
const ProcessorSection = dynamic(() => import('@/components/sections/ProcessorSection'));
const FeaturesSection = dynamic(() => import('@/components/sections/FeaturesSection'));
const CameraLineupSection = dynamic(() => import('@/components/sections/CameraLineupSection'));
const GallerySection = dynamic(() => import('@/components/sections/GallerySection'));
const ComparisonSection = dynamic(() => import('@/components/sections/ComparisonSection'));
const CTASection = dynamic(() => import('@/components/sections/CTASection'), { ssr: false });
const CustomCursor = dynamic(() => import('@/components/ui/CustomCursor'), { ssr: false });

export default function Home() {
  return (
    <SmoothScrollProvider>
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main className="relative bg-black overflow-hidden">
        <HeroSection />
        <div className="divider mx-6" />
        <SpecsSection />
        <ProductViewerSection />
        <div className="divider mx-6" />
        <ExplodedSection />
        <SensorSection />
        <div className="divider mx-6" />
        <ProcessorSection />
        <FeaturesSection />
        <div className="divider mx-6" />
        <CameraLineupSection />
        <GallerySection />
        <div className="divider mx-6" />
        <ComparisonSection />
        <CTASection />
      </main>
      <Footer />
    </SmoothScrollProvider>
  );
}
