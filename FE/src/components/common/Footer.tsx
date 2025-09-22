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
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* 본문 그리드 */}
        <div className="w-full">
          {/* 로고 */}
          <div className="flex justify-center lg:justify-start mb-4">
            <img
              src="/logo_2.png"
              alt="혼문 로고"
              className="w-16 h-16 select-none"
              draggable={false}
            />
          </div>
          
          {/* 소개 텍스트와 연락처 정보를 나란히 배치 */}
          <div className="w-full flex flex-col lg:flex-row lg:justify-between lg:items-start gap-4 lg:gap-8">
            {/* 소개 텍스트 */}
            <div className="text-center lg:text-left">
              <p className="text-[15px] text-gray-700 leading-7 mb-4">
                완벽한 웨딩을 위한 스마트한 계획과 관리<br />
                당신의 특별한 날을 더욱 완벽하게 만들어드립니다.
              </p>
              <p className="text-sm text-gray-600">
                © 2024 혼문. All rights reserved.
              </p>
            </div>

            {/* 연락처 정보 - 오른쪽 끝에 배치 */}
            <address className="text-center lg:text-right not-italic flex-shrink-0 lg:ml-auto">
              <div className="space-y-2">
                <div className="flex justify-center lg:justify-end items-center gap-2">
                  <Mail size={16} className="text-pink-500" />
                  <a
                    href="mailto:contact@honmun.co.kr"
                    className="text-gray-800 hover:underline"
                  >
                    contact@honmun.co.kr
                  </a>
                </div>
                <div className="flex justify-center lg:justify-end items-center gap-2">
                  <Phone size={16} className="text-pink-500" />
                  <a href="tel:0212345678" className="text-gray-800">
                    02-1234-5678
                  </a>
                </div>
                <div className="flex justify-center lg:justify-end items-center gap-2">
                  <MapPin size={16} className="text-pink-500" />
                  <span className="text-gray-800">서울특별시 강남구</span>
                </div>
              </div>
            </address>
          </div>
          
          {/* 하단 여백 공간 */}
          <div className="h-2"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;