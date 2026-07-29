"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
 

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const mobileLinkClass = 'block text-green-700 hover:text-black hover:scale-105 transition-all duration-200';

  return (
    <>
      {/* Top Info Banner Bar - always visible */}
      <div className="fixed inset-x-0 top-0 z-50 bg-gray-100 border-b border-gray-200 py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 text-xs sm:text-sm font-bold tracking-wide text-green-800 uppercase">
          <span className="text-left leading-tight block">
            Serving Williamsburg &<br className="sm:hidden" /> Surrounding Communities
          </span>
          <a href="tel:7575617913" className="whitespace-nowrap shrink-0 text-sm sm:text-lg font-extrabold hover:underline">
            757-561-7913
          </a>
        </div>
      </div>

      <div aria-hidden="true" className="h-11 sm:h-12" />

      <header className="relative w-full bg-white shadow-sm border-b border-gray-200 z-30">

      {/* Main Navigation Bar - always visible */}
      <div className="overflow-hidden border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 h-24 sm:h-28 flex items-center justify-between">
        
        {/* Logo - Scaled up to counteract transparent file padding */}
        <Link href="/" className="flex items-center h-full">
          <Image
            src="/logo.png"
            alt="Legendary Landscaping LLC"
            width={220} 
            height={220}
            className="h-full w-auto object-contain scale-[1.3] origin-left"
            priority
          />
        </Link>

        {/* Navigation Links - Clear, readable text sizes */}
        <nav className="hidden md:flex items-center gap-6 md:gap-8 text-base lg:text-lg font-bold text-green-700">
          <Link href="/about" className="text-green-700 hover:text-black hover:scale-105 transition-all duration-200 inline-block">About</Link>
          <Link href="/services" className="text-green-700 hover:text-black hover:scale-105 transition-all duration-200 inline-block">Services</Link>
          <Link href="/service-areas" className="text-green-700 hover:text-black hover:scale-105 transition-all duration-200 inline-block">Service Areas</Link>
          <Link href="/portfolio" className="text-green-700 hover:text-black hover:scale-105 transition-all duration-200 inline-block">Portfolio</Link>
          <Link href="/testimonials" className="text-green-700 hover:text-black hover:scale-105 transition-all duration-200 inline-block">Testimonials</Link>
          <Link href="/contact" className="text-green-700 hover:text-black hover:scale-105 transition-all duration-200 inline-block">Contact</Link>
        </nav>

        {/* Mobile Hamburger Menu Button */}
        <button
          type="button"
          className="md:hidden inline-flex items-center justify-center rounded-md p-2 text-green-700 hover:text-black transition-colors touch-manipulation relative z-50"
          aria-label="Toggle navigation menu"
          aria-controls="mobile-nav"
          aria-expanded={isMobileMenuOpen}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          <svg className="h-7 w-7 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {isMobileMenuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" />
            )}
          </svg>
        </button>
        </div>
      </div>

      {/* Mobile Navigation Backdrop */}
      {isMobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 bg-black/10 md:hidden z-20"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Navigation Drawer */}
      <nav
        id="mobile-nav"
        className={`absolute left-0 right-0 top-full md:hidden bg-white px-6 shadow-sm transition-all duration-300 ease-out overflow-hidden z-40 ${
          isMobileMenuOpen
            ? 'max-h-96 py-4 opacity-100 border-t border-gray-200 pointer-events-auto'
            : 'max-h-0 py-0 opacity-0 border-t-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-4 text-lg font-bold">
          <Link href="/about" className={mobileLinkClass} onClick={() => setIsMobileMenuOpen(false)}>About</Link>
          <Link href="/services" className={mobileLinkClass} onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
          <Link href="/service-areas" className={mobileLinkClass} onClick={() => setIsMobileMenuOpen(false)}>Service Areas</Link>
          <Link href="/portfolio" className={mobileLinkClass} onClick={() => setIsMobileMenuOpen(false)}>Portfolio</Link>
          <Link href="/testimonials" className={mobileLinkClass} onClick={() => setIsMobileMenuOpen(false)}>Testimonials</Link>
          <Link href="/contact" className={mobileLinkClass} onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
        </div>
      </nav>
      </header>
    </>
  );
}