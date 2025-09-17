import React from 'react';
import { Users, Eye, Edit, UserPlus, Settings } from 'lucide-react';

interface PartnerConnectionProps {
  isConnected: boolean;
  partnerName?: string;
  permissions?: {
    canView: boolean;
    canEdit: boolean;
  };
  onInvitePartner: () => void;
  onManagePermissions: () => void;
  onDisconnect?: () => void;
}

export const PartnerConnection: React.FC<PartnerConnectionProps> = ({
  isConnected,
  partnerName,
  permissions,
  onInvitePartner,
  onManagePermissions,
  onDisconnect
}) => {
  if (isConnected && partnerName && permissions) {
    // 연결된 상태
    return (
      <section className="bg-white px-6 py-8 border-t border-gray-100">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 border border-green-200">
            {/* 헤더 */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-green-900">
                    파트너와 연결됨
                  </h2>
                  <p className="text-sm text-green-700">
                    {partnerName}님과 함께 웨딩을 준비하고 있어요
                  </p>
                </div>
              </div>
              <button
                onClick={onManagePermissions}
                className="p-2 text-green-600 hover:text-green-700 transition-colors"
                title="권한 관리"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>

            {/* 권한 정보 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className={`
                flex items-center gap-3 p-3 rounded-lg
                ${permissions.canView ? 'bg-green-100' : 'bg-gray-100'}
              `}>
                <Eye className={`w-5 h-5 ${
                  permissions.canView ? 'text-green-600' : 'text-gray-400'
                }`} />
                <div>
                  <div className="font-medium text-gray-900">보기 권한</div>
                  <div className="text-sm text-gray-600">
                    {permissions.canView ? '허용됨' : '제한됨'}
                  </div>
                </div>
              </div>

              <div className={`
                flex items-center gap-3 p-3 rounded-lg
                ${permissions.canEdit ? 'bg-green-100' : 'bg-gray-100'}
              `}>
                <Edit className={`w-5 h-5 ${
                  permissions.canEdit ? 'text-green-600' : 'text-gray-400'
                }`} />
                <div>
                  <div className="font-medium text-gray-900">수정 권한</div>
                  <div className="text-sm text-gray-600">
                    {permissions.canEdit ? '허용됨' : '제한됨'}
                  </div>
                </div>
              </div>
            </div>

            {/* 액션 버튼들 */}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={onManagePermissions}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <Settings className="w-4 h-4" />
                권한 관리
              </button>
              {onDisconnect && (
                <button
                  onClick={onDisconnect}
                  className="flex items-center gap-2 px-4 py-2 text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors"
                >
                  연결 해제
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // 미연결 상태
  return (
    <section className="bg-white px-6 py-8 border-t border-gray-100">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 rounded-xl p-6 border border-pink-200">
          {/* 헤더 */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 mx-auto mb-4 bg-pink-100 rounded-full flex items-center justify-center">
              <UserPlus className="w-8 h-8 text-pink-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">
              파트너와 함께 준비해요
            </h2>
            <p className="text-gray-600">
              예랑/예신을 초대해서 함께 웨딩을 준비하고 계획을 공유하세요
            </p>
          </div>

          {/* 기능 소개 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
              <div className="p-2 bg-pink-100 rounded-lg">
                <Eye className="w-5 h-5 text-pink-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">실시간 동기화</div>
                <div className="text-sm text-gray-600">
                  모든 계획이 실시간으로 공유돼요
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-white rounded-lg">
              <div className="p-2 bg-purple-100 rounded-lg">
                <Edit className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="font-medium text-gray-900">권한 설정</div>
                <div className="text-sm text-gray-600">
                  보기/수정 권한을 자유롭게 설정
                </div>
              </div>
            </div>
          </div>

          {/* 초대 버튼 */}
          <div className="text-center">
            <button
              onClick={onInvitePartner}
              className="inline-flex items-center gap-2 bg-pink-500 text-white px-6 py-3 rounded-lg hover:bg-pink-600 transition-all duration-200 hover:scale-105 font-medium"
            >
              <UserPlus className="w-5 h-5" />
              파트너 초대하기
            </button>
            <p className="mt-2 text-xs text-gray-500">
              이메일이나 전화번호로 간편하게 초대할 수 있어요
            </p>
          </div>

          {/* 권한 안내 */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Settings className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">권한 안내</span>
            </div>
            <div className="text-sm text-blue-800 space-y-1">
              <div>• <strong>보기 권한:</strong> 모든 계획과 진행 상황을 확인할 수 있어요</div>
              <div>• <strong>수정 권한:</strong> 할 일 추가/수정, 예산 관리 등이 가능해요</div>
              <div>• 언제든지 권한을 변경하거나 연결을 해제할 수 있어요</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};