import React, { useState, useEffect } from 'react';
import logo from '../../assets/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '/home' },
    { label: 'Photography', href: '/photo' },
    { label: 'Films', href: '/films' },
    { label: 'Originals', href: '/originals' },
    { label: 'Get In Touch', href: '/get-in-touch' }
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/home" className="relative z-10 group">
            <div className="w-24 md:w-28 transition-transform duration-300 group-hover:scale-105">
              <img src={logo} alt="Reclipse Logo" className="w-full" />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="relative text-sm font-light text-gray-700 hover:text-gray-900 tracking-wider transition-colors duration-300 group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gray-900 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden relative z-10 flex flex-col gap-1.5 w-7 h-6 justify-center group"
            aria-label="Toggle menu"
          >
            <span className={`w-full h-0.5 bg-gray-800 transition-all duration-300 ${
              isMenuOpen ? 'rotate-45 translate-y-2' : 'group-hover:w-5/6'
            }`}></span>
            <span className={`w-full h-0.5 bg-gray-800 transition-all duration-300 ${
              isMenuOpen ? 'opacity-0' : ''
            }`}></span>
            <span className={`w-full h-0.5 bg-gray-800 transition-all duration-300 ${
              isMenuOpen ? '-rotate-45 -translate-y-2' : 'group-hover:w-5/6 group-hover:ml-auto'
            }`}></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          isMenuOpen ? 'max-h-96 opacity-100 mt-6' : 'max-h-0 opacity-0'
        }`}>
          <nav className="flex flex-col gap-5 py-4 border-t border-gray-200">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-base font-light text-gray-700 hover:text-gray-900 hover:pl-2 transition-all duration-300 tracking-wide"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;