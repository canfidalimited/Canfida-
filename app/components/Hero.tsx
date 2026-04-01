// components/HeroSection.tsx
import React from 'react';
import Image from 'next/image';

const HeroSection: React.FC = () => {
  return (
    <section className="relative h-screen flex items-end text-white overflow-hidden pb-32">
      {/* 1. Background Image (Crucial for SEO and Performance) */}
      <Image
        src="/images/hongkong-skyline.jpg" // Use your image path
        alt="Night skyline of a modern city overlooking a bay, symbolizing growth and future."
        fill // Use fill instead of layout="fill" in Next.js 13+
        style={{ objectFit: 'cover' }}
        quality={85}
        priority 
        className="z-0"
      />

      {/* 2. Dark Overlay for better text readability and "mood" */}
      <div className="absolute inset-0 bg-black opacity-60 z-10"></div>

      {/* 3. Content Container - Adjusted for Bottom-Left Positioning */}
      <div className="relative z-20 container mx-auto px-6 max-w-7xl text-left">
        {/* Heading - Increased size and line height for 'pixel-perfect' look */}
        <h1 className="text-[5.5rem] leading-[5.8rem] sm:text-[8rem] sm:leading-[8rem] md:text-[10rem] md:leading-[10rem] font-medium tracking-tight whitespace-pre-wrap">
          We <br />
          reimagine <br />
          tomorrow
        </h1>

        {/* Sub-Headline - Matching the smaller font weight and size */}
        <p className="text-xl md:text-2xl mt-4 mb-12 font-light max-w-xl">
          Driving growth and molding the future through transformative change
        </p>

        {/* Call to Action Button - Simple white button */}
        <a 
          href="/contact" 
          className="inline-block px-10 py-3 text-base font-semibold uppercase tracking-wider bg-white text-black hover:bg-gray-100 transition duration-300"
          aria-label="Contact us to start your transformative change"
        >
          GET IN TOUCH
        </a>
      </div>
      
      {/* Optional: Navigation Arrows (for the slider effect) */}
      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 flex flex-col space-y-2 p-4 z-20">
        <button className="text-white opacity-50 hover:opacity-100 transition">{'<'}</button>
        <button className="text-white hover:opacity-100 transition">{'>'}</button> {/* The visible arrow */}
      </div>
    </section>
  );
};

export default HeroSection;