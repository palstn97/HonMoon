import { useState } from 'react';
import { UserPlus, Share2 } from 'lucide-react';
import ChoiceCard from '../../components/card/ChoiceCard';
import CoupleInviteModal from './CoupleInviteModal';

const Couple = () => {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const handleOpenInviteModal = () => {
    setIsInviteModalOpen(true);
  };
  const handleCloseInviteModal = () => {
    setIsInviteModalOpen(false);
  };

  return (
    <div style={{ 
      backgroundColor: '#f9fafb',
      padding: '40px 20px',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center'
    }}>
      {/* 페이지 제목 */}
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ 
          fontSize: '32px', 
          fontWeight: 'bold', 
          color: '#111827', 
          margin: '0'
        }}>
          커플 관리
        </h1>
        <p style={{ 
          fontSize: '16px', 
          color: '#6b7280', 
          marginTop: '8px',
          margin: '8px 0 0 0'
        }}>
          파트너와 함께 웨딩 준비를 시작해보세요
        </p>
      </div>

      {/* ChoiceCard 컴포넌트 */}
      <ChoiceCard 
        width='700px'
        centerIcon={
          <img src="/couplePageImg.png" alt="커플 아이콘"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain'
          }}/>
        }
        title="파트너와 연결하세요"
        subtitle="파트너를 초대하여 함께 웨딩 준비를 시작해보세요. 예산 관리부터 일정 공유까지 모든 것을 함께 할 수 있습니다."
        options={[
          {
            icon: <UserPlus size={20} color="#ec4899" />,
            title: "파트너 초대",
            description: "초대 코드를 생성하여 파트너에게 보내세요",
            style: { backgroundColor: '#fdf2f8' },
            hoverStyle: { backgroundColor: '#fce7f3' },
            onClick: handleOpenInviteModal, // 모달 열기 함수 연결
            bgColor: "",
            hoverColor: "",
            iconBgColor: ""
          },
          {
            icon: <Share2 size={20} color="#8b5cf6" />,
            title: "정보 공유", 
            description: "예산, 일정, 할 일을 실시간으로 공유하세요",
            style: { backgroundColor: '#faf5ff' },
            hoverStyle: { backgroundColor: '#f3e8ff' },
            onClick: () => console.log("정보 공유"),
            bgColor: "",
            hoverColor: "",
            iconBgColor: ""
          }
        ]}
        bottomButton={{
          text: "파트너 초대하기",
          onClick: handleOpenInviteModal, // 모달 열기 함수 연결
          style: {
            backgroundColor: '#f59e0b',
            color: 'white'
          }
        }}
      />

      {/* 파트너 초대 모달 */}
      <CoupleInviteModal
        isOpen={isInviteModalOpen}
        onClose={handleCloseInviteModal}
      />
    </div>
  );
};

export default Couple;