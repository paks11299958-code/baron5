
import React from 'react';
import Logo from './Logo';

const BrandIdentity: React.FC = () => {
  const variations = [
    { id: 1, title: 'Corporate Identity', subtitle: '공식 브랜드 로고 (Primary)', bg: 'bg-white', isDark: false },
    { id: 2, title: 'Dark Mode', subtitle: '어두운 배경용 반전 로고', bg: 'bg-navy', isDark: true },
    { id: 3, title: 'Minimal Gray', subtitle: '저명도 배경 스타일', bg: 'bg-slate-100', isDark: false },
    { id: 4, title: 'Deep Tech', subtitle: '전문성을 강조한 다크 테마', bg: 'bg-slate-900', isDark: true },
  ];

  return (
    <section id="brand" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-blue-600 font-bold uppercase tracking-[0.2em] text-xs mb-4">Brand Identity</h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 tracking-tight">
            신뢰와 기술의 연결,<br />
            바론의 정체성
          </h3>
          <p className="text-slate-600 text-lg leading-relaxed font-light">
            바론에쓰엔씨의 로고는 끊임없이 연결되는 <span className="text-blue-600 font-bold">네트워크 인프라</span>와 <br className="hidden md:block" />
            고객의 가치를 보호하는 강력한 <span className="text-slate-900 font-bold">비즈니스 파트너십</span>을 상징합니다.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {variations.map((v) => (
            <div 
              key={v.id} 
              className={`${v.bg} rounded-[2rem] p-12 border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 group flex flex-col items-center justify-between min-h-[300px]`}
            >
              <div className="flex-grow flex items-center justify-center w-full">
                <div className="transform transition-transform duration-500 group-hover:scale-110">
                  <Logo isDark={v.isDark} className="h-14 md:h-16" />
                </div>
              </div>
              <div className="text-center mt-8">
                <h4 className={`font-black text-lg mb-2 uppercase tracking-tight ${v.isDark ? 'text-white' : 'text-slate-900'}`}>
                  {v.title}
                </h4>
                <p className={`text-sm font-medium ${v.isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {v.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-slate-50 rounded-[2.5rem] border border-slate-200 flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/4 flex justify-center">
            <div className="w-24 h-24 bg-white rounded-3xl shadow-lg flex items-center justify-center">
              <div className="w-12 h-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
            </div>
          </div>
          <div className="md:w-3/4 text-center md:text-left">
            <h4 className="text-xl font-bold text-slate-900 mb-2">지속 가능한 인프라의 상징</h4>
            <p className="text-slate-600 leading-relaxed">
              우리의 브랜드 마크는 단순한 장식 이상의 의미를 지닙니다. 붉은 곡선은 고객의 안전한 비즈니스 경계를, 
              직선적인 타이포그래피는 바론의 정직하고 견고한 기술력을 나타냅니다. 
              이 두 요소의 조화가 바로 바론에쓰엔씨가 추구하는 미래 지향적 IT 솔루션의 핵심입니다.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandIdentity;
