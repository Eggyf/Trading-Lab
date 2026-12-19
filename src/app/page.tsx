"use client";

import Navbar from "@/components/shared/Navbar";
import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import Features from "@/components/landing/Features";
import Screener from "@/components/landing/Screener";
import BlogPreview from "@/components/landing/BlogPreview";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[rgb(var(--bg))] relative overflow-x-hidden scanline-overlay">
      {/* Background grid pattern */}
      <div className="fixed inset-0 grid-bg pointer-events-none -z-20" aria-hidden="true" />

      {/* Subtle radial gradients */}
      <div className="fixed inset-0 pointer-events-none -z-10" aria-hidden="true">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-[rgb(var(--accent))]/0.02 blur-3xl animate-float" style={{ animationDuration: '30s', animationDelay: '0s' }} />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-[rgb(var(--accent))]/0.02 blur-3xl animate-float" style={{ animationDuration: '25s', animationDelay: '5s' }} />
      </div>

      <Navbar variant="public" />
      <Hero />
      <Stats />
      <Features />
      <Screener />
      <BlogPreview />
      <CTA />
      <Footer />
    </div>
  );
}
