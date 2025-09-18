import React, { useState, useEffect } from 'react';
import { generateInviteCode } from '../../utils/generateInviteCode';
import { Link } from 'lucide-react'

interface CoupleInviteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CoupleInviteModal: React.FC<CoupleInviteModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [inviteCode, setInviteCode] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  // 클립보드에 코드 복사
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(inviteCode);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (error) {
      console.error('클립보드 복사 실패:', error);
      // fallback: 구형 브라우저 지원
      const textArea = document.createElement('textarea');
      textArea.value = inviteCode;
      document.body.appendChild(textArea);
      textArea.select();
      try {
        document.execCommand('copy');
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      } catch (fallbackError) {
        console.error('fallback 복사도 실패:', fallbackError);
      }
      document.body.removeChild(textArea);
    }
  };

  // 모달이 열릴 때마다 즉시 새 코드 생성
  useEffect(() => {
    if (isOpen) {
      // 유틸 함수를 사용하여 즉시 랜덤 코드 생성
      const newCode = generateInviteCode();
      setInviteCode(newCode);
      setIsCopied(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      {/* 배경 오버레이 */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)'
        }}
        onClick={onClose}
      />
      
      {/* 모달 컨텐츠 */}
      <div style={{
        position: 'relative',
        backgroundColor: 'white',
        borderRadius: '20px',
        padding: '32px',
        width: '100%',
        maxWidth: '400px',
        margin: '0 16px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)'
      }}>
        {/* 헤더 */}
        <div style={{
          textAlign: 'center',
          marginBottom: '32px'
        }}>
          <h2 style={{
            fontSize: '20px',
            fontWeight: '700',
            color: '#111827',
            margin: 0
          }}>파트너 초대</h2>
        </div>

        {/* 링크 아이콘 */}
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          marginBottom: '32px'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            backgroundColor: '#3b82f6', /* --color-couple */
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Link size={20} color="white" strokeWidth={2.5} />
          </div>
        </div>

        {/* 제목과 설명 */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h3 style={{
            fontSize: '20px',
            fontWeight: '700',
            color: '#111827',
            marginBottom: '8px',
            margin: '0 0 8px 0'
          }}>
            초대 코드 생성 완료
          </h3>
          <p style={{
            fontSize: '16px',
            color: '#6b7280',
            margin: 0
          }}>
            아래 코드를 파트너에게 보내주세요
          </p>
        </div>

        {/* 초대 코드 필드 */}
        <div style={{ marginBottom: '32px' }}>
          <label style={{
            display: 'block',
            fontSize: '16px',
            fontWeight: '600',
            color: '#374151',
            marginBottom: '12px'
          }}>
            초대 코드
          </label>
          <div style={{
            width: '100%',
            padding: '16px',
            border: '2px solid #e5e7eb',
            borderRadius: '12px',
            backgroundColor: '#f9fafb',
            fontSize: '24px',
            fontWeight: '700',
            color: '#111827',
            textAlign: 'center',
            letterSpacing: '3px',
            fontFamily: 'monospace',
            minHeight: '60px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxSizing: 'border-box',
            wordBreak: 'break-all'
          }}>
            {inviteCode}
          </div>
        </div>

        {/* 버튼들 */}
        <div style={{
          display: 'flex',
          gap: '12px',
          marginBottom: '24px'
        }}>
          {/* 복사하기 버튼 */}
          <button
            onClick={copyToClipboard}
            disabled={!inviteCode}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '14px 20px',
              border: '2px solid #d1d5db',
              borderRadius: '12px',
              backgroundColor: 'white',
              cursor: !inviteCode ? 'not-allowed' : 'pointer',
              opacity: !inviteCode ? 0.5 : 1,
              transition: 'all 0.2s',
              fontSize: '16px',
              fontWeight: '600',
              color: '#374151',
              boxSizing: 'border-box'
            }}
            onMouseEnter={(e) => {
              if (inviteCode) {
                e.currentTarget.style.backgroundColor = '#f9fafb';
                e.currentTarget.style.borderColor = '#9ca3af';
              }
            }}
            onMouseLeave={(e) => {
              if (inviteCode) {
                e.currentTarget.style.backgroundColor = 'white';
                e.currentTarget.style.borderColor = '#d1d5db';
              }
            }}
          >
            <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            {isCopied ? '복사됨!' : '복사하기'}
          </button>

          {/* 닫기 버튼 */}
          <button
            onClick={onClose}
            style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              padding: '14px 20px',
              border: '2px solid #d1d5db',
              borderRadius: '12px',
              backgroundColor: 'white',
              cursor: 'pointer',
              transition: 'all 0.2s',
              fontSize: '16px',
              fontWeight: '600',
              color: '#374151',
              boxSizing: 'border-box'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#f9fafb';
              e.currentTarget.style.borderColor = '#9ca3af';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'white';
              e.currentTarget.style.borderColor = '#d1d5db';
            }}
          >
            <svg style={{ width: '20px', height: '20px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
            닫기
          </button>
        </div>

        {/* 안내 메시지 */}
        <div style={{
          backgroundColor: '#dbeafe',
          border: '1px solid #93c5fd',
          borderRadius: '12px',
          padding: '16px'
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px'
          }}>
            <div style={{
              flexShrink: 0,
              width: '24px',
              height: '24px',
              backgroundColor: '#3b82f6',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <span style={{
                color: 'white',
                fontSize: '14px',
                fontWeight: 'bold'
              }}>!</span>
            </div>
            <div style={{ fontSize: '12px', color: '#1e40af' }}>
              <p style={{
                fontWeight: '600',
                marginBottom: '4px',
                margin: '0 0 4px 0'
              }}>사용법</p>
              <p style={{ margin: 0, lineHeight: '1.5' }}>
                파트너에게 초대 코드를 전달하고 코드를 입력하면 연동이 됩니다. 코드는 한 번만 사용 가능합니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoupleInviteModal;