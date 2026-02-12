import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center py-6 px-8 bg-cream sticky top-0 z-50 shadow-sm">
      
      {/* 1. LOGO */}
      <div className="text-2xl font-heading font-bold text-sage tracking-wide">
        <Link href="/">DR. MAYA REYNOLDS</Link>
      </div>

      {/* 2. CENTER LINKS (Hidden on Mobile) */}
      <ul className="hidden md:flex space-x-8 text-charcoal font-body text-sm tracking-widest uppercase">
        <li><Link href="#services" className="hover:text-sage transition">Services</Link></li>
        <li><Link href="#about" className="hover:text-sage transition">About</Link></li>
        <li><Link href="#faq" className="hover:text-sage transition">FAQ</Link></li>
        <li><Link href="#contact" className="hover:text-sage transition">Contact</Link></li>
      </ul>

      {/* 3. RIGHT SIDE (Search Icon + Button) */}
      <div className="flex items-center gap-4">
        
        {/* Search Icon SVG */}
        <button className="text-charcoal hover:text-sage transition p-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
          </svg>
        </button>

        {/* Book Consult Button */}
        <a 
          href="#contact" 
          className="bg-sage text-white px-5 py-2 text-sm rounded-full font-body hover:bg-opacity-90 transition hidden sm:block"
        >
          Book Consult
        </a>

        {/* Mobile-only "Book" text (optional small version if space is tight) */}
        <a 
          href="#contact" 
          className="bg-sage text-white px-3 py-2 text-xs rounded-full font-body hover:bg-opacity-90 transition sm:hidden"
        >
          Book
        </a>

      </div>

    </nav>
  );
}