// import { useState } from 'react';
// import { UserPlus, Share2 } from 'lucide-react';
// import ChoiceCard from '../../components/card/ChoiceCard';
// import CoupleInviteModal from './CoupleInviteModal';

// const Couple = () => {
//   const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
//   const handleOpenInviteModal = () => {
//     setIsInviteModalOpen(true);
//   };
//   const handleCloseInviteModal = () => {
//     setIsInviteModalOpen(false);
//   };

//   return (
//     <div className="min-h-screen bg-theme-bg [font-family:Georgia,serif]">
//       <div className="container mx-auto px-4 py-16 flex flex-col items-center">
//         {/* 페이지 제목 */}
//         <div className="text-center mb-12">
//           <h1 className="text-3xl font-bold text-theme-text mb-4">커플 관리</h1>
//           <p className="text-base text-theme-muted">
//             파트너와 함께 웨딩 준비를 시작해보세요
//           </p>
//         </div>

//         {/* ChoiceCard 컴포넌트 */}
//         <ChoiceCard
//           width="700px"
//           centerIcon={
//             <img
//               src="/couplePageImg.png"
//               alt="커플 아이콘"
//               style={{
//                 width: '100%',
//                 height: '100%',
//                 objectFit: 'contain',
//               }}
//             />
//           }
//           title="파트너와 연결하세요"
//           subtitle="파트너를 초대하여 함께 웨딩 준비를 시작해보세요. 예산 관리부터 일정 공유까지 모든 것을 함께 할 수 있습니다."
//           options={[
//             {
//               icon: <UserPlus size={20} color="#ec4899" />,
//               title: '파트너 초대',
//               description: '초대 코드를 생성하여 파트너에게 보내세요',
//               style: { backgroundColor: '#fdf2f8' },
//               hoverStyle: { backgroundColor: '#fce7f3' },
//               onClick: handleOpenInviteModal, // 모달 열기 함수 연결
//               bgColor: '',
//               hoverColor: '',
//               iconBgColor: '',
//             },
//             {
//               icon: <Share2 size={20} color="#8b5cf6" />,
//               title: '정보 공유',
//               description: '예산, 일정, 할 일을 실시간으로 공유하세요',
//               style: { backgroundColor: '#faf5ff' },
//               hoverStyle: { backgroundColor: '#f3e8ff' },
//               onClick: () => console.log('정보 공유'),
//               bgColor: '',
//               hoverColor: '',
//               iconBgColor: '',
//             },
//           ]}
//           bottomButton={{
//             text: '파트너 초대하기',
//             onClick: handleOpenInviteModal, // 모달 열기 함수 연결
//             style: {
//               backgroundColor: '#f59e0b',
//               color: 'white',
//             },
//           }}
//         />

//         {/* 파트너 초대 모달 */}
//         <CoupleInviteModal
//           isOpen={isInviteModalOpen}
//           onClose={handleCloseInviteModal}
//         />
//       </div>
//     </div>
//   );
// };

// export default Couple;


// import { useState } from 'react';
// import { UserPlus, Share2, Heart } from 'lucide-react';
// import ChoiceCard from '../../components/card/ChoiceCard';
// import CoupleJoinModal from './CoupleJoinModal';
// import CoupleInviteModal from './CoupleInviteModal';
// import { useUserStore } from '../../store/useUserStore'; // Zustand store import

// // API 호출 함수 (coupleService.ts에서 가져올 예정)
// const generateInviteCode = async (email: string): Promise<{ message: string; data: string }> => {
//   const response = await fetch('/api/couple/invite', {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//       'Authorization': `Bearer ${localStorage.getItem('token')}`, // 인증 토큰
//     },
//     body: JSON.stringify({ email }), // API 명세서에 맞게 email 포함
//   });

//   if (!response.ok) {
//     throw new Error('초대 코드 생성에 실패했습니다.');
//   }

//   return response.json();
// };

// const Couple = () => {
//   const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
//   const [inviteCode, setInviteCode] = useState<string>('');
//   const [isGeneratingCode, setIsGeneratingCode] = useState(false);
//   const [error, setError] = useState<string>('');
  
//   // Zustand store에서 사용자 정보 가져오기
//   const { user } = useUserStore();

//   const handleOpenInviteModal = async () => {
//     // 사용자 이메일이 없으면 에러 처리
//     if (!user?.email) {
//       setError('사용자 정보를 찾을 수 없습니다. 다시 로그인해주세요.');
//       return;
//     }

//     try {
//       setIsGeneratingCode(true);
//       setError('');
      
//       // API 호출로 초대 코드 생성 (이메일 포함)
//       const response = await generateInviteCode(user.email);
//       setInviteCode(response.data);
//       setIsInviteModalOpen(true);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : '초대 코드 생성에 실패했습니다.');
//       console.error('초대 코드 생성 오류:', err);
//     } finally {
//       setIsGeneratingCode(false);
//     }
//   };

//   const handleCloseInviteModal = () => {
//     setIsInviteModalOpen(false);
//     setInviteCode('');
//     setError('');
//   };

//   function handleJoinSuccess(): void {
//     throw new Error('Function not implemented.');
//   }

//   return (
//     <div className="min-h-screen bg-theme-bg [font-family:Georgia,serif]">
//       <div className="container mx-auto px-4 py-16 flex flex-col items-center">
//         {/* 페이지 제목 */}
//         <div className="text-center mb-12">
//           <h1 className="text-3xl font-bold text-theme-text mb-4">커플 관리</h1>
//           <p className="text-base text-theme-muted">
//             파트너와 함께 웨딩 준비를 시작해보세요
//           </p>
//         </div>

//         {/* 상단 버튼 영역 */}
//         <div className="w-full max-w-4xl mb-8 flex justify-end">
//           <button
//             onClick={handleOpenInviteModal}
//             className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-700 rounded-lg hover:bg-pink-200 transition-colors duration-200"
//           >
//             <Heart className="h-4 w-4" />
//             파트너 등록하기
//           </button>
//         </div>

//         {/* 에러 메시지 표시 */}
//         {error && (
//           <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
//             {error}
//           </div>
//         )}

//         {/* ChoiceCard 컴포넌트 */}
//         <ChoiceCard
//           width="700px"
//           centerIcon={
//             <img
//               src="/couplePageImg.png"
//               alt="커플 아이콘"
//               style={{
//                 width: '100%',
//                 height: '100%',
//                 objectFit: 'contain',
//               }}
//             />
//           }
//           title="파트너와 연결하세요"
//           subtitle="파트너를 초대하여 함께 웨딩 준비를 시작해보세요. 예산 관리부터 일정 공유까지 모든 것을 함께 할 수 있습니다."
//           options={[
//             {
//               icon: <UserPlus size={20} color="#ec4899" />,
//               title: '파트너 초대',
//               description: '초대 코드를 생성하여 파트너에게 보내세요',
//               style: { backgroundColor: '#fdf2f8' },
//               hoverStyle: { backgroundColor: '#fce7f3' },
//               onClick: handleOpenInviteModal,
//               bgColor: '',
//               hoverColor: '',
//               iconBgColor: '',
//             },
//             {
//               icon: <Share2 size={20} color="#8b5cf6" />,
//               title: '정보 공유',
//               description: '예산, 일정, 할 일을 실시간으로 공유하세요',
//               style: { backgroundColor: '#faf5ff' },
//               hoverStyle: { backgroundColor: '#f3e8ff' },
//               onClick: () => console.log('정보 공유'),
//               bgColor: '',
//               hoverColor: '',
//               iconBgColor: '',
//             },
//           ]}
//           bottomButton={{
//             text: isGeneratingCode ? '초대 코드 생성 중...' : '파트너 초대하기',
//             onClick: handleOpenInviteModal,
//             style: {
//               backgroundColor: isGeneratingCode ? '#9ca3af' : '#f59e0b',
//               color: 'white',
//               cursor: isGeneratingCode ? 'not-allowed' : 'pointer',
//             },
//             disabled: isGeneratingCode,
//           }}
//         />

//         {/* 파트너 초대 모달 (코드 생성) */}
//         <CoupleInviteModal
//           isOpen={isInviteModalOpen}
//           onClose={handleCloseInviteModal}
//           inviteCode={inviteCode}
//         />

//         {/* 파트너 등록 모달 (코드 입력) */}
//         <CoupleJoinModal
//           isOpen={isInviteModalOpen}
//           onClose={handleCloseInviteModal}
//           onSuccess={handleJoinSuccess}
//         />
//       </div>
//     </div>
//   );
// };

// export default Couple;

// import { useState } from "react";
// import { UserPlus, Share2, Heart } from "lucide-react";
// import ChoiceCard from "../../components/card/ChoiceCard";
// import CoupleJoinModal from "./CoupleJoinModal";
// import CoupleInviteModal from "./CoupleInviteModal";
// import { useUserStore } from "../../store/useUserStore"; // Zustand store
// import { generateInviteCode } from "../../api/coupleService"; // API 모듈 사용

// const Couple = () => {
//   const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
//   const [inviteCode, setInviteCode] = useState<string>("");
//   const [isGeneratingCode, setIsGeneratingCode] = useState(false);
//   const [error, setError] = useState<string>("");

//   // Zustand store에서 사용자 정보 가져오기
//   const { user } = useUserStore();

//   const handleOpenInviteModal = async () => {
//     if (!user?.email) {
//       setError("사용자 정보를 찾을 수 없습니다. 다시 로그인해주세요.");
//       return;
//     }

//     try {
//       setIsGeneratingCode(true);
//       setError("");

//       // API 호출 (이제 email은 body로 보내지 않음, 서버가 로그인된 유저로 처리)
//       const response = await generateInviteCode();
//       setInviteCode(response.code || response.data); // 응답 구조에 따라 조정 필요
//       setIsInviteModalOpen(true);
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "초대 코드 생성에 실패했습니다."
//       );
//       console.error("초대 코드 생성 오류:", err);
//     } finally {
//       setIsGeneratingCode(false);
//     }
//   };

//   const handleCloseInviteModal = () => {
//     setIsInviteModalOpen(false);
//     setInviteCode("");
//     setError("");
//   };

//   function handleJoinSuccess(): void {
//     console.log("파트너 등록 성공");
//   }

//   return (
//     <div className="min-h-screen bg-theme-bg [font-family:Georgia,serif]">
//       <div className="container mx-auto px-4 py-16 flex flex-col items-center">
//         {/* 페이지 제목 */}
//         <div className="text-center mb-12">
//           <h1 className="text-3xl font-bold text-theme-text mb-4">커플 관리</h1>
//           <p className="text-base text-theme-muted">
//             파트너와 함께 웨딩 준비를 시작해보세요
//           </p>
//         </div>

//         {/* 상단 버튼 영역 */}
//         <div className="w-full max-w-4xl mb-8 flex justify-end">
//           <button
//             onClick={handleOpenInviteModal}
//             className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-700 rounded-lg hover:bg-pink-200 transition-colors duration-200"
//           >
//             <Heart className="h-4 w-4" />
//             파트너 등록하기
//           </button>
//         </div>

//         {/* 에러 메시지 */}
//         {error && (
//           <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
//             {error}
//           </div>
//         )}

//         {/* ChoiceCard */}
//         <ChoiceCard
//           width="700px"
//           centerIcon={
//             <img
//               src="/couplePageImg.png"
//               alt="커플 아이콘"
//               style={{
//                 width: "100%",
//                 height: "100%",
//                 objectFit: "contain",
//               }}
//             />
//           }
//           title="파트너와 연결하세요"
//           subtitle="파트너를 초대하여 함께 웨딩 준비를 시작해보세요. 예산 관리부터 일정 공유까지 모든 것을 함께 할 수 있습니다."
//           options={[
//             {
//               icon: <UserPlus size={20} color="#ec4899" />,
//               title: "파트너 초대",
//               description: "초대 코드를 생성하여 파트너에게 보내세요",
//               style: { backgroundColor: "#fdf2f8" },
//               hoverStyle: { backgroundColor: "#fce7f3" },
//               onClick: handleOpenInviteModal,
//               bgColor: "",
//               hoverColor: "",
//               iconBgColor: "",
//             },
//             {
//               icon: <Share2 size={20} color="#8b5cf6" />,
//               title: "정보 공유",
//               description: "예산, 일정, 할 일을 실시간으로 공유하세요",
//               style: { backgroundColor: "#faf5ff" },
//               hoverStyle: { backgroundColor: "#f3e8ff" },
//               onClick: () => console.log("정보 공유"),
//               bgColor: "",
//               hoverColor: "",
//               iconBgColor: "",
//             },
//           ]}
//           bottomButton={{
//             text: isGeneratingCode ? "초대 코드 생성 중..." : "파트너 초대하기",
//             onClick: handleOpenInviteModal,
//             style: {
//               backgroundColor: isGeneratingCode ? "#9ca3af" : "#f59e0b",
//               color: "white",
//               cursor: isGeneratingCode ? "not-allowed" : "pointer",
//             },
//             disabled: isGeneratingCode,
//           }}
//         />

//         {/* 초대 모달 */}
//         <CoupleInviteModal
//           isOpen={isInviteModalOpen}
//           onClose={handleCloseInviteModal}
//           inviteCode={inviteCode}
//         />

//         {/* 파트너 등록 모달 */}
//         <CoupleJoinModal
//           isOpen={false} // ✅ 별도의 상태로 제어하는 게 안전
//           onClose={handleCloseInviteModal}
//           onSuccess={handleJoinSuccess}
//         />
//       </div>
//     </div>
//   );
// };

// export default Couple;


import { useState } from "react";
import { UserPlus, Share2, Heart } from "lucide-react";
import ChoiceCard from "../../components/card/ChoiceCard";
import CoupleJoinModal from "./CoupleJoinModal";
import CoupleInviteModal from "./CoupleInviteModal";
import { useUserStore } from "../../store/useUserStore"; // Zustand store
import { generateInviteCode } from "../../api/coupleService"; // API 모듈 사용

const Couple = () => {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteCode, setInviteCode] = useState<string>("");
  const [isGeneratingCode, setIsGeneratingCode] = useState(false);
  const [error, setError] = useState<string>("");

  // Zustand store에서 사용자 정보 가져오기
  const { user } = useUserStore();

  const handleOpenInviteModal = async () => {
    // 로컬 스토리지에서 이메일 확인 (JWT 토큰이 없는 상태)
    const localEmail = localStorage.getItem('userEmail') || user?.email;
    
    if (!localEmail) {
      setError("사용자 정보를 찾을 수 없습니다. 다시 로그인해주세요.");
      return;
    }

    try {
      setIsGeneratingCode(true);
      setError("");

      // API 호출 - 이메일을 body에 포함
      const response = await generateInviteCode({ email: localEmail });
      setInviteCode(response.data); // API 명세서에 따라 data 필드에 초대 코드
      setIsInviteModalOpen(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "초대 코드 생성에 실패했습니다."
      );
      console.error("초대 코드 생성 오류:", err);
    } finally {
      setIsGeneratingCode(false);
    }
  };

  const handleCloseInviteModal = () => {
    setIsInviteModalOpen(false);
    setInviteCode("");
    setError("");
  };

  function handleJoinSuccess(): void {
    console.log("파트너 등록 성공");
  }

  return (
    <div className="min-h-screen bg-theme-bg [font-family:Georgia,serif]">
      <div className="container mx-auto px-4 py-16 flex flex-col items-center">
        {/* 페이지 제목 */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-theme-text mb-4">커플 관리</h1>
          <p className="text-base text-theme-muted">
            파트너와 함께 웨딩 준비를 시작해보세요
          </p>
        </div>

        {/* 상단 버튼 영역 */}
        <div className="w-full max-w-4xl mb-8 flex justify-end gap-3">
          <button
            onClick={handleOpenInviteModal}
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors duration-200"
          >
            <Heart className="h-4 w-4" />
            코드로 등록하기
          </button>
          <button
            onClick={handleOpenInviteModal}
            disabled={isGeneratingCode}
            className="inline-flex items-center gap-2 px-4 py-2 bg-pink-100 text-pink-700 rounded-lg hover:bg-pink-200 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Heart className="h-4 w-4" />
            {isGeneratingCode ? "코드 생성 중..." : "파트너 등록하기"}
          </button>
        </div>

        {/* 에러 메시지 */}
        {error && (
          <div className="mb-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {/* ChoiceCard */}
        <ChoiceCard
          width="700px"
          centerIcon={
            <img
              src="/couplePageImg.png"
              alt="커플 아이콘"
              className="items-center"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            />
          }
          title="파트너와 연결하세요"
          subtitle="파트너를 초대하여 함께 웨딩 준비를 시작해보세요. 예산 관리부터 일정 공유까지 모든 것을 함께 할 수 있습니다."
          options={[
            {
              icon: <UserPlus size={20} color="#ec4899" />,
              title: "파트너 초대",
              description: "초대 코드를 생성하여 파트너에게 보내세요",
              style: { backgroundColor: "#fdf2f8" },
              hoverStyle: { backgroundColor: "#fce7f3" },
              onClick: handleOpenInviteModal,
              bgColor: "",
              hoverColor: "",
              iconBgColor: "",
            },
            {
              icon: <Share2 size={20} color="#8b5cf6" />,
              title: "정보 공유",
              description: "예산, 일정, 할 일을 실시간으로 공유하세요",
              style: { backgroundColor: "#faf5ff" },
              hoverStyle: { backgroundColor: "#f3e8ff" },
              onClick: () => console.log("정보 공유"),
              bgColor: "",
              hoverColor: "",
              iconBgColor: "",
            },
          ]}
          bottomButton={{
            text: isGeneratingCode ? "초대 코드 생성 중..." : "파트너 초대하기",
            onClick: handleOpenInviteModal,
            style: {
              backgroundColor: isGeneratingCode ? "#9ca3af" : "#f59e0b",
              color: "white",
              cursor: isGeneratingCode ? "not-allowed" : "pointer",
            },
            disabled: isGeneratingCode,
          }}
        />

        {/* 초대 모달 */}
        <CoupleInviteModal
          isOpen={isInviteModalOpen}
          onClose={handleCloseInviteModal}
          inviteCode={inviteCode}
        />

        {/* 파트너 등록 모달 */}
        <CoupleJoinModal
          isOpen={false} // ✅ 별도의 상태로 제어하는 게 안전
          onClose={handleCloseInviteModal}
          onSuccess={handleJoinSuccess}
        />
      </div>
    </div>
  );
};

export default Couple;
