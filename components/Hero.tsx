
import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const emailHref = "mailto:contact@baronsnc.co.kr?subject=[상담문의] 인프라 솔루션 도입 관련 문의";

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#0a0f1e]">
      {/* Background Image Container */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-[20000ms] scale-105"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=2000")',
          backgroundPosition: 'center 30%' 
        }}
      >
        {/* Transparent Overlays for Visibility & Readability */}
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1e] via-[#0a0f1e]/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0f1e]"></div>
        
        {/* Subtle Particle Texture to mimic the provided image's sparkles */}
        <div className="absolute inset-0 opacity-[0.15] mix-blend-screen" style={{ backgroundImage: 'radial-gradient(circle, #ffffff 0.5px, transparent 0)', backgroundSize: '30px 30px' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <div className="inline-flex items-center space-x-3 bg-blue-500/20 border border-blue-500/40 backdrop-blur-md rounded-full px-5 py-2 mb-8 animate-fade-in-up">
            <span className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-ping"></span>
            <span className="text-blue-300 text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">The Standard of Connectivity</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-black text-white leading-[1.1] mb-8 animate-fade-in-up break-keep" style={{ animationDelay: '200ms' }}>
            Leading the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 italic">Standard</span> of <br />
            Network Infra.
          </h1>
          
          <p className="text-base md:text-2xl text-slate-300 mb-12 max-w-2xl leading-relaxed animate-fade-in-up font-light break-keep" style={{ animationDelay: '400ms' }}>
            (주)바론에쓰엔씨는 고도화된 기술력과 풍부한 실적을 기반으로 <br className="hidden md:block" />
            고객사의 비즈니스 가치를 극대화하는 인프라를 구축합니다.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '600ms' }}>
            <a 
              href="#services" 
              className="group flex items-center justify-center space-x-3 bg-blue-600 hover:bg-blue-700 text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl font-bold transition-all transform hover:translate-y-[-4px] shadow-2xl shadow-blue-600/40 text-sm md:text-base"
            >
              <span>사업 포트폴리오</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href={emailHref}
              className="flex items-center justify-center bg-white/5 hover:bg-white/10 border border-white/20 text-white px-8 md:px-10 py-4 md:py-5 rounded-2xl font-bold backdrop-blur-sm transition-all hover:border-white/40 text-sm md:text-base"
            >
              실시간 상담 신청
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2 opacity-50 text-white">
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll Down</span>
        <ChevronDown size={20} />
      </div>
    </section>
  );
};

export default Hero;
