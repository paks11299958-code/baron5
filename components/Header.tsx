
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: '서비스', href: '#services' },
    { name: '기업강점', href: '#strengths' },
    { name: 'CEO 인사말', href: '#about' },
    { name: '문의하기', href: '#contact' },
  ];

  const emailHref = "mailto:contact@baronsnc.co.kr?subject=[상담문의] 네트워크 인프라 구축 관련 문의드립니다";

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-white py-5'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo Section */}
        <a href="#" className="flex items-center transition-transform hover:scale-[1.02] active:scale-95">
          <Logo className={isScrolled ? "h-9 md:h-10" : "h-10 md:h-12"} />
        </a>

        {/* Navigation menu */}
        <nav className="hidden lg:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[15px] font-bold tracking-tight text-slate-700 hover:text-blue-600 transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full"></span>
            </a>
          ))}
          <a
            href={emailHref}
            className="bg-blue-600 text-white px-7 py-3 rounded-full text-sm font-bold hover:bg-blue-700 transition-all transform hover:translate-y-[-2px] shadow-lg shadow-blue-500/20 ml-4"
          >
            상담 신청
          </a>
        </nav>

        {/* Mobile Toggle Button */}
        <button 
          className="lg:hidden p-2 rounded-lg text-slate-900 hover:bg-slate-100 transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`lg:hidden fixed inset-0 top-0 h-screen bg-white z-[60] transform transition-transform duration-500 ease-in-out ${
        isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full p-8 pt-24">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-2xl font-black text-slate-800 py-5 border-b border-slate-100 flex justify-between items-center"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
                <span className="text-blue-600 text-sm">VIEW</span>
              </a>
            ))}
          </div>
          <div className="mt-auto pb-10">
            <a
              href={emailHref}
              className="block w-full bg-blue-600 text-white py-6 rounded-2xl font-bold text-center text-xl shadow-xl shadow-blue-600/20"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              전문가 상담 시작하기
            </a>
          </div>
          <button 
            onClick={() => setIsMobileMenuOpen(false)} 
            className="absolute top-6 right-6 p-3 bg-slate-100 rounded-full text-slate-900"
          >
            <X size={24} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
