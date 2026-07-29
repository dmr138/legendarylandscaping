import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-gray-900 text-gray-300 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Column 1: Identity */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">Legendary Landscaping LLC</h3>
          <p className="text-sm text-gray-400 leading-relaxed">
            Premium residential and commercial landscaping services in Williamsburg and surrounding areas. Built on quality, reliability, and precision work.
          </p>
        </div>

        {/* Column 2: Navigation */}
        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="#about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="#services" className="hover:text-white transition-colors">Our Services</Link></li>
            <li><Link href="#service-areas" className="hover:text-white transition-colors">Service Areas</Link></li>
            <li><Link href="#contact" className="hover:text-white transition-colors">Request a Quote</Link></li>
          </ul>
        </div>

        {/* Column 3: Business Details */}
        <div>
          <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Phone: <a href="tel:7575617913" className="text-white hover:underline">757-561-7913</a></li>
            <li>Location: Williamsburg, VA</li>
            <li className="text-xs mt-4 text-green-500 font-semibold">Fully Licensed & Insured</li>
          </ul>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="border-t border-gray-800 bg-gray-950 py-6 px-6 text-center text-xs text-gray-500">
        <p>&copy; {currentYear} Legendary Landscaping LLC. All rights reserved.</p>
      </div>
    </footer>
  );
}