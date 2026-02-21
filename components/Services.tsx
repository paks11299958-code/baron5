
import React from 'react';
import { Network, ShieldCheck, Headphones, Layers, Server, Cpu } from 'lucide-react';

const serviceData = [
  {
    title: '네트워크 인프라 설계',
    subtitle: 'Network Infrastructure Design',
    description: '기업의 비즈니스 환경에 최적화된 유·무선 네트워크 인프라를 설계하고 구축하여 안정적인 업무 환경을 제공합니다.',
    icon: <Network className="w-10 h-10 text-blue-500" />,
    features: ['LAN/WAN 최적화', '무선 인프라 구축', '데이터센터 아키텍처']
  },
  {
    title: '보안 및 매니지드 서비스',
    subtitle: 'Security & Managed Services',
    description: '날로 진화하는 위협으로부터 소중한 자산을 보호하기 위해 최신 보안 솔루션과 통합 관제 서비스를 제공합니다.',
    icon: <ShieldCheck className="w-10 h-10 text-blue-500" />,
    features: ['통합 위협 관리', '엔드포인트 보안', '클라우드 보안 관제']
  },
  {
    title: '24/7 전문 유지보수',
    subtitle: '24/7 Professional Maintenance',
    description: '전문 엔지니어가 365일 24시간 상시 대기하여 예방 점검 및 장애 시 신속한 복구를 통해 비즈니스 연속성을 보장합니다.',
    icon: <Headphones className="w-10 h-10 text-blue-500" />,
    features: ['실시간 성능 모니터링', '긴급 장애 대응', '정기 기술 점검']
  }
];

const Services: React.FC = () => {
  return (
    <section className="py-20 md:py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-[10px] md:text-xs mb-4">Core Business</h2>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-8 break-keep leading-[1.2]">
            최상의 IT 파트너로서 제공하는 <br className="hidden sm:block" />
            <span className="text-blue-600">(주)바론에쓰엔씨</span>의 핵심 서비스
          </h3>
          <div className="w-12 h-1 bg-blue-600 mx-auto mb-8 rounded-full"></div>
          <p className="text-sm md:text-lg text-slate-600 leading-relaxed break-keep max-w-2xl mx-auto">
            단순한 장비 공급을 넘어, 설계부터 운영까지 비즈니스의 성공을 위한 <br className="hidden md:block" />
            엔드 투 엔드(End-to-End) 네트워크 솔루션을 경험하십시오.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {serviceData.map((service, index) => (
            <div 
              key={index} 
              className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group hover:-translate-y-2"
            >
              <div className="bg-blue-50 w-16 h-16 md:w-20 md:h-20 rounded-2xl flex items-center justify-center mb-6 md:mb-8 group-hover:bg-blue-600 transition-colors duration-500">
                <div className="group-hover:text-white transition-colors duration-500">
                  {service.icon}
                </div>
              </div>
              <h4 className="text-[10px] font-bold text-blue-600 uppercase tracking-tighter mb-2">{service.subtitle}</h4>
              <h5 className="text-lg md:text-xl font-bold text-slate-900 mb-4">{service.title}</h5>
              <p className="text-slate-600 text-sm leading-relaxed mb-8 break-keep">
                {service.description}
              </p>
              <ul className="space-y-3">
                {service.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center text-sm text-slate-500">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-3"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        {/* Secondary Services Strip */}
        <div className="mt-12 md:mt-16 bg-[#0f172a] rounded-3xl p-6 md:p-12 text-white flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6 md:gap-8">
          <div className="flex items-center gap-5">
            <div className="bg-white/10 p-3 md:p-4 rounded-xl flex-shrink-0">
              <Layers className="w-6 h-6 md:w-8 md:h-8 text-blue-400" />
            </div>
            <div>
              <h4 className="text-lg md:text-xl font-bold">System Integration (SI)</h4>
              <p className="text-slate-400 text-xs md:text-sm">최신 기술을 융합한 통합 시스템 구축</p>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="bg-white/10 p-3 md:p-4 rounded-xl flex-shrink-0">
              <Server className="w-6 h-6 md:w-8 md:h-8 text-blue-400" />
            </div>
            <div>
              <h4 className="text-lg md:text-xl font-bold">Server & Storage</h4>
              <p className="text-slate-400 text-xs md:text-sm">고가용성 서버 인프라 최적화</p>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <div className="bg-white/10 p-3 md:p-4 rounded-xl flex-shrink-0">
              <Cpu className="w-6 h-6 md:w-8 md:h-8 text-blue-400" />
            </div>
            <div>
              <h4 className="text-lg md:text-xl font-bold">Cloud Migration</h4>
              <p className="text-slate-400 text-xs md:text-sm">안전하고 신속한 클라우드 전환</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
