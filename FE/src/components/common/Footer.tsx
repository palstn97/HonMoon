/*
  name: Footer
  summary: 모든 페이지에 필요한 footer.
  props:
    없습니다.
*/
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[var(--color-neutral-100)] [font-family:Georgia,serif]">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <div>
          
          {/* 로고 영역 */}
          <div className="flex items-center mb-3">
            <img src="/logo_2.png" alt="혼문 로고" className="w-10 h-10 mr-2" />
          </div>
          
          {/* 메인 컨텐츠 - 설명과 연락처를 양쪽 끝에 배치 */}
          <div className="flex justify-between items-start mb-8">
            {/* 왼쪽 - 설명 */}
            <div className="flex-1 max-w-md">
              <p className="text-sm text-gray-600 leading-6 mb-1">
                완벽한 웨딩을 위한 스마트한 계획과 관리
              </p>
              <p className="text-sm text-gray-600 leading-6 mb-3">
                당신의 특별한 날을 더욱 완벽하게 만들어드립니다.
              </p>
              <p className="text-xs text-gray-500">
                © 2025 혼문. All rights reserved.
              </p>
            </div>
            
            {/* 오른쪽 - 연락처 */}
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex items-center gap-2">
                <Mail size={16} color="#ec4899" />
                <span className="text-gray-700">contact@honmun.co.kr</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} color="#ec4899" />
                <span className="text-gray-700">02-1234-5678</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} color="#ec4899" />
                <span className="text-gray-700">서울특별시 강남구</span>
              </div>
            </div>
          </div>
          
          {/* 하단 여백 공간 */}
          <div className="h-2"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;