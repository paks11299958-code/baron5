
import React from 'react';
import { CheckCircle2, Award, Briefcase, Users } from 'lucide-react';

const Strengths: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-50 rounded-full blur-3xl opacity-50"></div>
      
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-3">Our Strengths</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight">
              20년의 신뢰, <br />
              기술로 증명하는 <br />
              전문가 그룹입니다.
            </h3>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Award className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">20년 이상의 기술 노하우</h4>
                  <p className="text-slate-600">
                    수많은 장애 현장과 복잡한 구축 프로젝트를 성공적으로 수행하며 쌓아온 독보적인 데이터와 경험을 보유하고 있습니다.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Briefcase className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">공공기관 및 대기업 레퍼런스</h4>
                  <p className="text-slate-600">
                    엄격한 기준을 요구하는 정부 부처, 지자체 및 국내 유수 대기업들과의 파트너십을 통해 높은 신뢰도를 검증받았습니다.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">최상급 전문 엔지니어 그룹</h4>
                  <p className="text-slate-600">
                    CCIE, PMP 등 국내외 최상위 공인 자격증을 보유한 숙련된 엔지니어들이 설계부터 구축, 운영까지 직접 책임집니다.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 grid grid-cols-2 gap-4">
            <div className="space-y-4 pt-12">
              <div className="bg-slate-900 rounded-2xl p-8 text-white">
                <p className="text-4xl font-bold mb-1">500+</p>
                <p className="text-slate-400 text-sm">Active Clients</p>
              </div>
              <div className="bg-blue-600 rounded-2xl p-8 text-white">
                <p className="text-4xl font-bold mb-1">98%</p>
                <p className="text-blue-100 text-sm">Client Retention</p>
              </div>
            </div>
            <div className="space-y-4">
              <div className="bg-slate-100 rounded-2xl p-8">
                <p className="text-4xl font-bold text-slate-900 mb-1">200+</p>
                <p className="text-slate-500 text-sm">Public Sector Refs</p>
              </div>
              <div className="bg-slate-800 rounded-2xl p-8 text-white">
                <p className="text-4xl font-bold mb-1">Top-Tier</p>
                <p className="text-slate-400 text-sm">Security Standards</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Strengths;
