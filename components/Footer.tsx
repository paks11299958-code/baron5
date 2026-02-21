
import React from 'react';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-navy text-white pt-16 md:pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-8">
              {/* 상단 메뉴와 동일한 로고 컴포넌트 적용 (다크 모드용) */}
              <Logo className="h-10 md:h-12" isDark={true} />
            </div>
            <p className="text-slate-400 max-w-md leading-relaxed mb-8 text-sm md:text-base break-keep">
              (주)바론에쓰엔씨는 정직한 기술과 혁신적인 솔루션으로 기업의 비즈니스 인프라를 지키고 연결합니다. 
              네트워크 시스템 통합의 표준을 만들어가는 당신의 든든한 파트너가 되겠습니다.
            </p>
            <div className="flex space-x-3">
              {['Facebook', 'LinkedIn', 'Blog'].map((social) => (
                <a 
                  key={social} 
                  href="#" 
                  className="px-3 md:px-4 py-2 rounded-lg border border-white/10 text-[10px] md:text-xs font-bold text-slate-400 hover:bg-white hover:text-navy transition-all uppercase tracking-widest"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-bold text-base md:text-lg mb-6 text-white/90">Quick Links</h5>
            <ul className="space-y-4 text-slate-400 text-sm font-medium">
              <li><a href="#services" className="hover:text-blue-400 transition-colors">서비스 영역</a></li>
              <li><a href="#strengths" className="hover:text-blue-400 transition-colors">기업 강점</a></li>
              <li><a href="#about" className="hover:text-blue-400 transition-colors">CEO 인사말</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">문의하기</a></li>
            </ul>
          </div>

          <div>
            <h5 className="font-bold text-base md:text-lg mb-6 text-white/90">Business Areas</h5>
            <ul className="space-y-4 text-slate-400 text-sm font-medium">
              <li>Network Design & SI</li>
              <li>Network Security Solutions</li>
              <li>Server & Storage Infra</li>
              <li>24/7 Managed Services</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <div className="text-slate-500 text-xs md:text-sm leading-relaxed break-keep">
              <p className="mb-1 font-semibold text-slate-400">주식회사 바론에쓰엔씨 (BARON S&C Co., Ltd.)</p>
              <p>주소: (10403) 경기도 고양시 일산동구 정발산로24 | 대표이사: 이수일</p>
              <p>Mobile: 010-2608-0526 | TEL: 0505-900-7893</p>
              <p className="mt-4 text-[10px] md:text-xs opacity-60">© 2024 BARON S&C Co., Ltd. All rights reserved.</p>
            </div>
            <div className="flex flex-wrap gap-4 md:gap-6 text-[10px] md:text-xs text-slate-400 uppercase tracking-widest font-bold">
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors underline underline-offset-4">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Ethics Management</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
