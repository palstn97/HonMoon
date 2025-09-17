import { useState } from 'react';
import { Check, X } from 'lucide-react';
import type { ChecklistData } from '../../types/auth';

interface SignupChecklistProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (checklistData: ChecklistData) => void;
}

export default function SignupChecklist({ isOpen, onClose, onComplete }: SignupChecklistProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<ChecklistData>({
    weddingDate: '',
    budget: '',
    guestCount: '',
    venue: '',
    style: '',
    priorities: []
  });

  if (!isOpen) return null;

  const steps = [
    {
      title: '웨딩 기본 정보',
      component: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              예상 웨딩 날짜
            </label>
            <input
              type="date"
              value={formData.weddingDate}
              onChange={(e) => setFormData({ ...formData, weddingDate: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              예상 예산
            </label>
            <select
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <option value="">선택해주세요</option>
              <option value="3000만원 이하">3,000만원 이하</option>
              <option value="3000-5000만원">3,000만원 ~ 5,000만원</option>
              <option value="5000-7000만원">5,000만원 ~ 7,000만원</option>
              <option value="7000-1억원">7,000만원 ~ 1억원</option>
              <option value="1억원 이상">1억원 이상</option>
            </select>
          </div>
        </div>
      )
    },
    {
      title: '웨딩 규모',
      component: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              예상 하객 수
            </label>
            <select
              value={formData.guestCount}
              onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <option value="">선택해주세요</option>
              <option value="50명 이하">50명 이하</option>
              <option value="50-100명">50명 ~ 100명</option>
              <option value="100-200명">100명 ~ 200명</option>
              <option value="200-300명">200명 ~ 300명</option>
              <option value="300명 이상">300명 이상</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              선호 웨딩홀 유형
            </label>
            <select
              value={formData.venue}
              onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
            >
              <option value="">선택해주세요</option>
              <option value="호텔 웨딩홀">호텔 웨딩홀</option>
              <option value="컨벤션센터">컨벤션센터</option>
              <option value="웨딩홀">독립 웨딩홀</option>
              <option value="야외 웨딩">야외 웨딩</option>
              <option value="교회">교회</option>
              <option value="기타">기타</option>
            </select>
          </div>
        </div>
      )
    },
    {
      title: '웨딩 스타일',
      component: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              선호 웨딩 스타일
            </label>
            <div className="grid grid-cols-2 gap-3">
              {['클래식', '모던', '로맨틱', '빈티지', '미니멀', '화려함'].map((style) => (
                <button
                  key={style}
                  onClick={() => setFormData({ ...formData, style })}
                  className={`p-3 text-center border rounded-lg transition-colors ${
                    formData.style === style
                      ? 'border-pink-500 bg-pink-50 text-pink-700'
                      : 'border-gray-300 hover:border-pink-300'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              중요하게 생각하는 것들 (복수 선택 가능)
            </label>
            <div className="space-y-2">
              {['사진/영상', '음식', '장소', '드레스', '꽃장식', '음향', '서비스'].map((priority) => (
                <label key={priority} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.priorities.includes(priority)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFormData({
                          ...formData,
                          priorities: [...formData.priorities, priority]
                        });
                      } else {
                        setFormData({
                          ...formData,
                          priorities: formData.priorities.filter(p => p !== priority)
                        });
                      }
                    }}
                    className="mr-3 h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
                  />
                  <span className="text-gray-700">{priority}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepComplete = () => {
    switch (currentStep) {
      case 0:
        return formData.weddingDate && formData.budget;
      case 1:
        return formData.guestCount && formData.venue;
      case 2:
        return formData.style && formData.priorities.length > 0;
      default:
        return false;
    }
  };

  const handleClose = () => {
    setCurrentStep(0);
    setFormData({
      weddingDate: '',
      budget: '',
      guestCount: '',
      venue: '',
      style: '',
      priorities: []
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-8 w-full max-w-2xl mx-4 relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={24} />
        </button>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">웨딩 계획 체크리스트</h2>
          <p className="text-gray-600">맞춤 서비스를 위해 몇 가지 질문에 답해주세요</p>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            {steps.map((_, index) => (
              <div key={index} className="flex items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index < currentStep
                      ? 'bg-pink-500 text-white'
                      : index === currentStep
                      ? 'bg-pink-100 border-2 border-pink-500 text-pink-500'
                      : 'bg-gray-200 text-gray-500'
                  }`}
                >
                  {index < currentStep ? <Check size={16} /> : index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 ${
                    index < currentStep ? 'bg-pink-500' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <h3 className="text-lg font-semibold text-gray-900">{steps[currentStep].title}</h3>
        </div>

        <div className="mb-8">
          {steps[currentStep].component}
        </div>

        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
          >
            이전
          </button>
          <button
            onClick={handleNext}
            disabled={!isStepComplete()}
            className="px-6 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:from-pink-600 hover:to-rose-600"
          >
            {currentStep === steps.length - 1 ? '완료' : '다음'}
          </button>
        </div>
      </div>
    </div>
  );
}