import { useState } from 'react';
import { UserPlus, Share2, Heart } from 'lucide-react';
import ChoiceCard from '../../components/card/ChoiceCard';
import CoupleJoinModal from './CoupleJoinModal';
import CoupleInviteModal from './CoupleInviteModal';
import { useUserStore } from '../../store/useUserStore';
import { generateInviteCode } from '../../api/coupleService';

const Couple = () => {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteCode, setInviteCode] = useState<string>('');
  const [isGeneratingCode, setIsGeneratingCode] = useState(false);
  const [error, setError] = useState<string>('');

  const { user } = useUserStore();

  const handleOpenInviteModal = async () => {
    const localEmail = localStorage.getItem('userEmail') || user?.email;

    if (!localEmail) {
      setError('사용자 정보를 찾을 수 없습니다. 다시 로그인해주세요.');
      return;
    }

    try {
      setIsGeneratingCode(true);
      setError('');
      const response = await generateInviteCode({ email: localEmail });
      setInviteCode(response.data);
      setIsInviteModalOpen(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : '초대 코드 생성에 실패했습니다.',
      );
      console.error('초대 코드 생성 오류:', err);
    } finally {
      setIsGeneratingCode(false);
    }
  };

  const handleCloseInviteModal = () => {
    setIsInviteModalOpen(false);
    setInviteCode('');
    setError('');
  };

  function handleJoinSuccess(): void {
    console.log('파트너 등록 성공');
  }

  return (
    <div className="min-h-screen bg-theme-bg [font-family:Georgia,serif]">
      <div className="container mx-auto px-4 py-8 sm:py-12 lg:py-16">
        <div className="flex flex-col items-center max-w-5xl mx-auto">
          {/* 제목 */}
          <div className="text-center mb-8 sm:mb-12">
            <h1 className="text-2xl sm:text-3xl font-bold text-theme-text mb-4">
              커플 관리
            </h1>
            <p className="text-sm sm:text-base text-theme-muted">
              파트너와 함께 웨딩 준비를 시작해보세요
            </p>
          </div>

          {/* 상단 버튼 */}
          <div className="w-full mb-6 sm:mb-8 flex justify-center sm:justify-end gap-3">
            <button
              onClick={handleOpenInviteModal}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors duration-200 text-sm"
            >
              <Heart className="h-4 w-4" />
              코드로 등록하기
            </button>
            <button
              onClick={handleOpenInviteModal}
              disabled={isGeneratingCode}
              className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-700 rounded-lg hover:bg-pink-200 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              <Heart className="h-4 w-4" />
              {isGeneratingCode ? '코드 생성 중...' : '파트너 등록하기'}
            </button>
          </div>

          {/* 에러 */}
          {error && (
            <div className="w-full max-w-2xl mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
              {error}
            </div>
          )}

          {/* ChoiceCard 래퍼 - 가로/세로 완전 중앙 */}
          <div className="w-full min-h-[400px] grid place-items-center">
            <div className="w-full max-w-[700px]">
              <ChoiceCard
                width="100%" // 컨테이너(700px) 너비를 꽉 채우게
                centerIcon={
                  <img
                    src="/couplePageImg.png"
                    alt="커플 아이콘"
                    className="block mx-auto"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                    }}
                  />
                }
                title="파트너와 연결하세요"
                subtitle="파트너를 초대하여 함께 웨딩 준비를 시작해보세요. 예산 관리부터 일정 공유까지 모든 것을 함께 할 수 있습니다."
                options={[
                  {
                    icon: <UserPlus size={20} color="#ec4899" />,
                    title: '파트너 초대',
                    description: '초대 코드를 생성하여 파트너에게 보내세요',
                    style: { backgroundColor: '#fdf2f8' },
                    hoverStyle: { backgroundColor: '#fce7f3' },
                    onClick: handleOpenInviteModal,
                    bgColor: '',
                    hoverColor: '',
                    iconBgColor: '',
                  },
                  {
                    icon: <Share2 size={20} color="#8b5cf6" />,
                    title: '정보 공유',
                    description: '예산, 일정, 할 일을 실시간으로 공유하세요',
                    style: { backgroundColor: '#faf5ff' },
                    hoverStyle: { backgroundColor: '#f3e8ff' },
                    onClick: () => console.log('정보 공유'),
                    bgColor: '',
                    hoverColor: '',
                    iconBgColor: '',
                  },
                ]}
                bottomButton={{
                  text: isGeneratingCode
                    ? '초대 코드 생성 중...'
                    : '파트너 초대하기',
                  onClick: handleOpenInviteModal,
                  style: {
                    backgroundColor: isGeneratingCode ? '#9ca3af' : '#f59e0b',
                    color: 'white',
                    cursor: isGeneratingCode ? 'not-allowed' : 'pointer',
                  },
                  disabled: isGeneratingCode,
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 초대 모달 */}
      <CoupleInviteModal
        isOpen={isInviteModalOpen}
        onClose={handleCloseInviteModal}
        inviteCode={inviteCode}
      />

      {/* 파트너 등록 모달 */}
      <CoupleJoinModal
        isOpen={false}
        onClose={handleCloseInviteModal}
        onSuccess={handleJoinSuccess}
      />
    </div>
  );
};

export default Couple;
