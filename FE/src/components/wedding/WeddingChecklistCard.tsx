import { useState, useEffect } from 'react';
import { Camera, ShoppingBag, Palette, Building2, X } from 'lucide-react';

export interface WeddingChecklistItem {
  id: string;
  name: string;
  icon: React.ReactNode;
  selected: boolean;
}

interface WeddingChecklistCardProps {
  onComplete: (selectedItems: string[]) => void;
  onClose?: () => void;
}

const WeddingChecklistCard = ({ onComplete, onClose }: WeddingChecklistCardProps) => {
  const [isClosing, setIsClosing] = useState(false);
  const [items, setItems] = useState<WeddingChecklistItem[]>([
    {
      id: 'studio',
      name: '스튜디오',
      icon: <Camera size={32} />,
      selected: false
    },
    {
      id: 'dress',
      name: '드레스',
      icon: <ShoppingBag size={32} />,
      selected: false
    },
    {
      id: 'makeup',
      name: '메이크업',
      icon: <Palette size={32} />,
      selected: false
    },
    {
      id: 'hall',
      name: '웨딩홀',
      icon: <Building2 size={32} />,
      selected: false
    }
  ]);

  const toggleItem = (id: string) => {
    setItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const selectedItems = items.filter(item => item.selected);
  const allSelected = items.every(item => item.selected);

  const handleComplete = () => {
    if (allSelected) {
      setIsClosing(true);
      setTimeout(() => {
        onComplete(selectedItems.map(item => item.id));
      }, 200);
    }
  };

  const handleClose = () => {
    if (onClose) {
      setIsClosing(true);
      setTimeout(() => {
        onClose();
      }, 200);
    }
  };

  return (
    <div className={`modal-overlay ${isClosing ? 'closing' : ''}`}>
      <div className={`modal-content w-full max-w-2xl ${isClosing ? 'closing' : ''}`}>
        {onClose && (
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          >
            <X size={24} />
          </button>
        )}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            결혼준비 체크리스트
          </h2>
          <p className="text-gray-600">
            완벽한 웨딩을 위해 필요한 항목들을 선택해주세요
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 mb-8">
          {items.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`
                cursor-pointer p-6 rounded-xl border-2 transition-all duration-200
                ${item.selected
                  ? 'border-pink-500 bg-pink-50 shadow-lg'
                  : 'border-gray-200 bg-white hover:border-pink-300 hover:shadow-md'
                }
              `}
            >
              <div className="flex flex-col items-center text-center">
                <div className={`
                  mb-4 p-4 rounded-full
                  ${item.selected ? 'bg-pink-100 text-pink-600' : 'bg-gray-100 text-gray-600'}
                `}>
                  {item.icon}
                </div>
                <h3 className={`
                  text-lg font-semibold
                  ${item.selected ? 'text-pink-600' : 'text-gray-900'}
                `}>
                  {item.name}
                </h3>
                <div className={`
                  mt-2 w-5 h-5 rounded-full border-2 flex items-center justify-center
                  ${item.selected
                    ? 'border-pink-500 bg-pink-500'
                    : 'border-gray-300'
                  }
                `}>
                  {item.selected && (
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-sm text-gray-500 mb-4">
            {selectedItems.length}/4 항목 선택됨
          </p>
          <button
            onClick={handleComplete}
            disabled={!allSelected}
            className={`
              px-8 py-3 rounded-lg font-semibold text-white transition-all duration-200
              ${allSelected
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 shadow-lg hover:shadow-xl'
                : 'bg-gray-300 cursor-not-allowed'
              }
            `}
          >
            {allSelected ? '회원가입 하기' : '모든 항목을 선택해주세요'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default WeddingChecklistCard;