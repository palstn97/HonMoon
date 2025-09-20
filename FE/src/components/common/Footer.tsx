/* Footer.tsx */
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer
      className="
        relative w-full
        bg-[color:var(--color-neutral-100,#e9e9e8)]
        shadow-[inset_0_1px_0_0_rgba(0,0,0,0.06)]
        pt-12 pb-12
      "
      aria-label="사이트 바닥글"
    >
      {/* 상단 캡 (컨테이너 폭과 정렬 맞춤) */}
      <div
        aria-hidden="true"
        className="
          absolute -top-6 left-1/2 -translate-x-1/2
          h-6 w-[min(1600px,92vw)]
          bg-white rounded-b-3xl
          
        "
      />

      {/* 컨테이너: 최대폭 1600px */}
      <div className="w-full  mx-auto px-4 sm:px-6 lg:px-8 ">
        {/* 로고 */}
        <div className="w-full flex justify-center mb-10">
          <img
            src="/logo_2.png"
            alt="혼문 로고"
            className="w-20 h-20 select-none"
            draggable={false}
          />
        </div>

        {/* 본문 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start">
          {/* 소개 문구: 중앙 6칸 */}
          <div className="md:col-span-6 md:col-start-4 text-center mx-auto">
            <p className="text-[15px] text-gray-700 leading-7">
              완벽한 웨딩을 위한 스마트한 계획과 관리
              <br className="hidden sm:block" />
              당신의 특별한 날을 더욱 완벽하게 만들어드립니다.
            </p>
            <p className="mt-3 text-sm text-gray-600">
              © 2025 혼문. All rights reserved.
            </p>
          </div>

          {/* 문의 영역: 소개 문구와 동일하게 중앙 6칸 */}
          <address className="md:col-span-6 md:col-start-4 text-center not-italic">
            <div className="flex justify-center items-center gap-2">
              <Mail size={16} className="text-pink-500" />
              <a
                href="mailto:contact@honmun.co.kr"
                className="text-gray-800 hover:underline"
              >
                contact@honmun.co.kr
              </a>
            </div>
            <div className="flex justify-center items-center gap-2 mt-1">
              <Phone size={16} className="text-pink-500" />
              <a href="tel:0212345678" className="text-gray-800">
                02-1234-5678
              </a>
            </div>
            <div className="flex justify-center items-center gap-2 mt-1">
              <MapPin size={16} className="text-pink-500" />
              <span className="text-gray-800">서울특별시 강남구</span>
            </div>
          </address>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
