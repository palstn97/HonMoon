import React from 'react';

const Modal = ({ isOpen, onClose, title, value, onSave, label }) => {
  const [inputValue, setInputValue] = React.useState(value);

  React.useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleSave = () => {
    onSave(inputValue);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 max-w-md mx-4">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">{title} 수정</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            {label}
          </label>
          {label === "완료된 항목" ? (
            <div className="flex gap-3">
              <input
                type="number"
                value={inputValue.completed || 0}
                onChange={(e) => setInputValue({
                  ...inputValue,
                  completed: Number(e.target.value) || 0
                })}
                placeholder="완료된 수"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <span className="flex items-center text-gray-500 font-medium">/</span>
              <input
                type="number"
                value={inputValue.total || 0}
                onChange={(e) => setInputValue({
                  ...inputValue,
                  total: Number(e.target.value) || 0
                })}
                placeholder="전체 수"
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          ) : (
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(Number(e.target.value) || 0)}
              placeholder="값을 입력하세요"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          )}
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 font-medium transition-colors"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2.5 text-white bg-blue-600 rounded-lg hover:bg-blue-700 font-medium transition-colors"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  );
};

const StatsCard = ({ icon, value, label, bgColor, onEdit }) => {
  return (
    <div className="bg-white rounded-lg p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg ${bgColor} flex items-center justify-center`}>
          {icon}
        </div>
        <button
          onClick={onEdit}
          className="text-gray-400 hover:text-gray-600 p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          <svg width="4" height="16" viewBox="0 0 4 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="2" cy="2" r="2" fill="currentColor"/>
            <circle cx="2" cy="8" r="2" fill="currentColor"/>
            <circle cx="2" cy="14" r="2" fill="currentColor"/>
          </svg>
        </button>
      </div>
      <div className="text-2xl font-bold text-gray-900 mb-2">
        {typeof value === 'object' ? 
          `${value.completed}/${value.total}` : 
          `₩${Number(value).toLocaleString()}`
        }
      </div>
      <div className="text-sm text-gray-500 font-medium">
        {label}
      </div>
    </div>
  );
};

const BudgetSetting = () => {
  const [data, setData] = React.useState({
    totalBudget: 0,
    marketAmount: 0,
    yearlyPurchase: 0,
    completedItems: { completed: 0, total: 0 }
  });

  const [modalState, setModalState] = React.useState({
    isOpen: false,
    type: '',
    title: '',
    value: 0,
    label: ''
  });

  const openModal = (type, title, value, label) => {
    setModalState({
      isOpen: true,
      type,
      title,
      value,
      label
    });
  };

  const closeModal = () => {
    setModalState({
      isOpen: false,
      type: '',
      title: '',
      value: 0,
      label: ''
    });
  };

  const handleSave = (newValue) => {
    setData(prevData => ({
      ...prevData,
      [modalState.type]: newValue
    }));
  };

  const statsData = [
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="#F59E0B" strokeWidth="2"/>
          <circle cx="12" cy="12" r="3" fill="#F59E0B"/>
        </svg>
      ),
      value: data.totalBudget,
      label: "총 예산",
      bgColor: "bg-yellow-100",
      type: "totalBudget"
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" stroke="#F97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      value: data.marketAmount,
      label: "시중 금액",
      bgColor: "bg-orange-100",
      type: "marketAmount"
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="#10B981" strokeWidth="2"/>
          <path d="M9 9h6v6H9z" fill="#10B981"/>
        </svg>
      ),
      value: data.yearlyPurchase,
      label: "년간 매입",
      bgColor: "bg-green-100",
      type: "yearlyPurchase"
    },
    {
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="#3B82F6" strokeWidth="2"/>
          <polyline points="12,6 12,12 16,14" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ),
      value: data.completedItems,
      label: "완료된 항목",
      bgColor: "bg-blue-100",
      type: "completedItems"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">예산 설정</h1>
          <p className="text-gray-600">예산 항목을 설정하고 관리하세요</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {statsData.map((stat, index) => (
            <StatsCard
              key={index}
              icon={stat.icon}
              value={stat.value}
              label={stat.label}
              bgColor={stat.bgColor}
              onEdit={() => openModal(stat.type, stat.label, stat.value, stat.label)}
            />
          ))}
        </div>
      </div>

      <Modal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        title={modalState.title}
        value={modalState.value}
        label={modalState.label}
        onSave={handleSave}
      />
    </div>
  );
};

export default BudgetSetting;