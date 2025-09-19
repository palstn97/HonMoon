/*
  name: Footer
  summary: 모든 페이지에 필요한 footer.
  props:
    없습니다.
*/
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[var(--color-neutral-100)]">
      <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">

        {/* 로고와 브랜드 섹션 */}
        <div className="w-full max-w-screen-lg mx-auto flex justify-center items-center mb-8">
          <div className="text-center">
            <img src="/logo_2.png" alt="혼문 로고" className="w-20 h-20 mx-auto mb-4" />
            <h2 className="text-3xl font-light tracking-wide mb-2" style={{
              fontFamily: 'Georgia, serif',
              color: '#8B4513'
            }}>
              <span style={{ fontFamily: 'Champignon', fontSize: '2.5rem' }}>H</span>
              <span style={{ fontFamily: 'Derivia' }}>ONMOON WEDDING</span>
            </h2>
            <p className="text-lg text-gray-700 mb-1">웨딩 플래닝 전문가가 제공하는 가이드</p>
            <p className="text-base text-gray-600">스마트하고 체계적인 결혼 준비를 시작하세요</p>
          </div>
        </div>

        <div className="w-full max-w-screen-lg mx-auto flex justify-around items-start gap-10">
          <div className="max-w-xl">
            <p className="text-sm text-gray-600 leading-6">
              완벽한 웨딩을 위한 스마트한 계획과 관리 <br />
              당신의 특별한 날을 더욱 완벽하게 만들어드립니다.
            </p>
            <p>© 2025 혼문. All rights reserved.</p>
          </div>

          <div className="w-[320px] shrink-0 text-right">
            {/* <h3 className="text-base font-semibold text-gray-800 mb-2">문의하기</h3> */}
            <div className="flex justify-end items-center gap-2">
              <Mail size={16} color="#ec4899" />
              <span className="text-gray-700">contact@honmun.co.kr</span>
            </div>
            <div className="flex justify-end items-center gap-2 mt-1">
              <Phone size={16} color="#ec4899" />
              <span className="text-gray-700">02-1234-5678</span>
            </div>
            <div className="flex justify-end items-center gap-2 mt-1">
              <MapPin size={16} color="#ec4899" />
              <span className="text-gray-700">서울특별시 강남구</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
