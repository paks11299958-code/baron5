
import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const emailHref = "mailto:contact@baronsnc.co.kr?subject=[상담문의] 바론에쓰엔씨 솔루션 도입 문의";

  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          <div className="lg:w-1/3">
            <h2 className="text-blue-600 font-bold uppercase tracking-widest text-xs mb-3">Get In Touch</h2>
            <h3 className="text-2xl md:text-4xl font-bold text-slate-900 mb-8 break-keep">비즈니스 협력을 위한 <br />첫 걸음을 시작하세요</h3>
            <p className="text-slate-600 mb-12 text-sm md:text-base break-keep">
              네트워크 구축, 보안 솔루션 도입, 유지보수 계약 등 
              어떠한 문의도 환영합니다. 전문 컨설턴트가 24시간 이내에 답변 드립니다.
            </p>

            <div className="space-y-6 md:space-y-8">
              <div className="flex items-center gap-5 group">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all flex-shrink-0">
                  <Phone className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">Contact Number</p>
                  <p className="text-base md:text-lg font-bold text-slate-900">010-2608-0526</p>
                  <p className="text-xs text-slate-500">Office: 0505-900-7893</p>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all flex-shrink-0">
                  <Mail className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">Email Address</p>
                  <p className="text-base md:text-lg font-bold text-slate-900 break-all">contact@baronsnc.co.kr</p>
                </div>
              </div>

              <div className="flex items-center gap-5 group">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-slate-100 rounded-full flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all flex-shrink-0">
                  <MapPin className="w-4 h-4 md:w-5 md:h-5" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 uppercase font-bold">Our Office</p>
                  <p className="text-sm font-bold text-slate-900 leading-tight">(10403) 경기도 고양시 일산동구 <br /> 정발산로24</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="bg-slate-50 p-6 md:p-12 rounded-3xl border border-slate-100">
              <div className="text-center mb-8 md:mb-10">
                <div className="inline-flex p-3 md:p-4 bg-blue-100 rounded-2xl mb-6">
                  <Mail className="w-6 h-6 md:w-8 md:h-8 text-blue-600" />
                </div>
                <h4 className="text-xl md:text-2xl font-bold text-slate-900 mb-4">이메일로 문의 남기기</h4>
                <p className="text-sm md:text-base text-slate-600 break-keep">아래 버튼을 클릭하시면 담당자에게 바로 메일을 발송하실 수 있습니다.</p>
              </div>

              <a 
                href={emailHref}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 md:py-6 rounded-2xl flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 transition-all transform hover:scale-[1.01] active:scale-95 shadow-xl shadow-blue-500/30 text-center"
              >
                <Send className="w-5 h-5 md:w-6 md:h-6" />
                <span className="text-base md:text-xl">상담 신청하기 (메일 작성)</span>
              </a>

              <div className="mt-8 text-center">
                <p className="text-xs md:text-sm text-slate-400">평일 기준 24시간 이내에 전문 엔지니어가 회신 드립니다.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
