
import React from 'react';

const CEOMessage: React.FC = () => {
  return (
    <section className="py-20 md:py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
          <div className="md:w-1/3 bg-navy relative h-[300px] md:min-h-[400px]">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800"
              alt="CEO Lee Soo-il"
              className="absolute inset-0 w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent"></div>
          </div>
          <div className="md:w-2/3 p-8 md:p-20 flex flex-col justify-center">
            <h3 className="text-xl md:text-3xl font-bold text-slate-900 mb-8 leading-relaxed break-keep">
              "기술의 정직함이 곧 <br className="md:hidden" />
              고객의 신뢰가 됩니다."
            </h3>

            <div className="space-y-6 text-slate-600 leading-loose text-sm md:text-base break-keep">
              <p>
                안녕하십니까, (주)바론에쓰엔씨 대표이사 이수일입니다. <br />
                급변하는 IT 환경 속에서 네트워크는 이제 단순한 연결을 넘어
                기업의 생존과 성장을 결정짓는 핵심 신경망이 되었습니다.
              </p>
              <p>
                저희 바론에쓰엔씨는 창립 이래 20년이 넘는 시간 동안
                '신뢰'와 '기술'이라는 두 가지 원칙을 고집해왔습니다.
                모두가 빠른 효율을 찾을 때, 저희는 보이지 않는 기초 인프라부터
                가장 완벽한 설계를 추구했습니다.
              </p>
              <p>
                고객사의 성공이 곧 저희의 가치라는 믿음으로,
                언제나 가장 정직한 기술과 최선의 서비스를 약속드립니다.
                여러분의 든든한 IT 파트너로서 함께 성장해 나가겠습니다.
              </p>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row items-center justify-between border-t border-slate-100 pt-8 gap-6 sm:gap-0">
              <div className="text-slate-900 font-bold text-sm md:text-base">
                (주)바론에쓰엔씨 대표이사
              </div>
              <div className="text-2xl md:text-3xl font-bold text-slate-800">
                이수일
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
};

export default CEOMessage;
