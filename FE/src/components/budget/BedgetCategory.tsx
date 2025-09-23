import React from 'react';

const BudgetCategoryItem = ({ icon, title, used, total, percentage, color, onEdit, onDelete }) => {
  const getColorClasses = (color) => {
    const colorMap = {
      red: {
        bg: 'bg-red-50',
        icon: 'bg-red-100',
        text: 'text-red-600',
        progress: 'bg-red-500'
      },
      yellow: {
        bg: 'bg-yellow-50',
        icon: 'bg-yellow-100',
        text: 'text-yellow-600',
        progress: 'bg-yellow-500'
      },
      green: {
        bg: 'bg-green-50',
        icon: 'bg-green-100',
        text: 'text-green-600',
        progress: 'bg-green-500'
      }
    };
    return colorMap[color] || colorMap.yellow;
  };

  const colorClasses = getColorClasses(color);

  return (
    <div className={`${colorClasses.bg} rounded-2xl p-4 mb-4`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`${colorClasses.icon} w-8 h-8 rounded-full flex items-center justify-center`}>
            {icon}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{title}</h3>
            <p className="text-sm text-gray-600">
              사용: ₩{used.toLocaleString()} / 예산: ₩{total.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`${colorClasses.text} font-bold text-lg`}>{percentage}%</span>
          <button
            onClick={onEdit}
            className="text-gray-400 hover:text-gray-600 p-1"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            onClick={onDelete}
            className="text-gray-400 hover:text-red-600 p-1"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <polyline points="3,6 5,6 21,6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`${colorClasses.progress} h-2 rounded-full transition-all duration-300`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        ></div>
      </div>
    </div>
  );
};

const Modal = ({ isOpen, onClose, title, onSave, initialData }) => {
  const [formData, setFormData] = React.useState({
    title: '',
    used: 0,
    total: 0,
    color: 'yellow'
  });

  React.useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      setFormData({ title: '', used: 0, total: 0, color: 'yellow' });
    }
  }, [initialData, isOpen]);

  const handleSave = () => {
    if (formData.title.trim()) {
      onSave(formData);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-96 max-w-md mx-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              카테고리 이름
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="카테고리 이름을 입력하세요"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              사용 금액
            </label>
            <input
              type="number"
              value={formData.used}
              onChange={(e) => setFormData({ ...formData, used: Number(e.target.value) || 0 })}
              placeholder="사용한 금액을 입력하세요"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              예산
            </label>
            <input
              type="number"
              value={formData.total}
              onChange={(e) => setFormData({ ...formData, total: Number(e.target.value) || 0 })}
              placeholder="예산을 입력하세요"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              색상
            </label>
            <select
              value={formData.color}
              onChange={(e) => setFormData({ ...formData, color: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="red">빨간색</option>
              <option value="yellow">노란색</option>
              <option value="green">초록색</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200"
          >
            취소
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700"
          >
            저장
          </button>
        </div>
      </div>
    </div>
  );
};

const BudgetCategory = () => {
  const [categories, setCategories] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  // DB에서 카테고리 데이터 로드
  React.useEffect(() => {
    const fetchCategories = async () => {
      try {
        // TODO: 실제 API 엔드포인트로 교체
        // const response = await fetch('/api/budget-categories');
        // const data = await response.json();
        // setCategories(data);
        
        // 임시 데이터 (API 연결 전까지)
        setTimeout(() => {
          setCategories([
            {
              id: 1,
              icon: '👗',
              title: '드레스/정장',
              used: 800000,
              total: 3000000,
              color: 'red'
            },
            {
              id: 2,
              icon: '📸',
              title: '사진/영상',
              used: 1800000,
              total: 2500000,
              color: 'yellow'
            },
            {
              id: 3,
              icon: '💄',
              title: '메이크업',
              used: 900000,
              total: 1500000,
              color: 'yellow'
            },
            {
              id: 4,
              icon: '🎁',
              title: '기타',
              used: 1200000,
              total: 3000000,
              color: 'green'
            }
          ]);
          setLoading(false);
        }, 500); // 로딩 시뮬레이션
      } catch (error) {
        console.error('카테고리 데이터 로드 실패:', error);
        setCategories([]);
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const [modalState, setModalState] = React.useState({
    isOpen: false,
    type: 'add', // 'add' or 'edit'
    editingId: null,
    initialData: null
  });

  const openAddModal = () => {
    setModalState({
      isOpen: true,
      type: 'add',
      editingId: null,
      initialData: null
    });
  };

  const openEditModal = (category) => {
    setModalState({
      isOpen: true,
      type: 'edit',
      editingId: category.id,
      initialData: category
    });
  };

  const closeModal = () => {
    setModalState({
      isOpen: false,
      type: 'add',
      editingId: null,
      initialData: null
    });
  };

  const handleSave = async (formData) => {
    try {
      if (modalState.type === 'add') {
        // TODO: 실제 API 엔드포인트로 교체
        // const response = await fetch('/api/budget-categories', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(formData)
        // });
        // const newCategory = await response.json();
        
        // 임시: 로컬 상태 업데이트
        const newCategory = {
          id: Date.now(),
          icon: '📝',
          ...formData
        };
        setCategories([...categories, newCategory]);
      } else {
        // TODO: 실제 API 엔드포인트로 교체
        // await fetch(`/api/budget-categories/${modalState.editingId}`, {
        //   method: 'PUT',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify(formData)
        // });
        
        // 임시: 로컬 상태 업데이트
        setCategories(categories.map(cat => 
          cat.id === modalState.editingId 
            ? { ...cat, ...formData }
            : cat
        ));
      }
    } catch (error) {
      console.error('카테고리 저장 실패:', error);
      // TODO: 에러 처리 (토스트 메시지 등)
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('이 카테고리를 삭제하시겠습니까?')) {
      try {
        // TODO: 실제 API 엔드포인트로 교체
        // await fetch(`/api/budget-categories/${id}`, {
        //   method: 'DELETE'
        // });
        
        // 임시: 로컬 상태 업데이트
        setCategories(categories.filter(cat => cat.id !== id));
      } catch (error) {
        console.error('카테고리 삭제 실패:', error);
        // TODO: 에러 처리 (토스트 메시지 등)
      }
    }
  };

  const calculatePercentage = (used, total) => {
    return total > 0 ? Math.round((used / total) * 100) : 0;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">예산 관리</h2>
            <p className="text-gray-600">카테고리별 예산을 설정하고 관리하세요</p>
          </div>
          <button
            onClick={openAddModal}
            className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 font-medium transition-colors"
          >
            카테고리 추가
          </button>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-500"></div>
            <span className="ml-3 text-gray-600">로딩 중...</span>
          </div>
        ) : categories.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-lg mb-2">📊</div>
            <p className="text-gray-500 mb-4">아직 등록된 카테고리가 없습니다.</p>
            <button
              onClick={openAddModal}
              className="text-yellow-600 hover:text-yellow-700 font-medium"
            >
              첫 번째 카테고리 추가하기
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {categories.map((category) => (
              <BudgetCategoryItem
                key={category.id}
                icon={category.icon}
                title={category.title}
                used={category.used}
                total={category.total}
                percentage={calculatePercentage(category.used, category.total)}
                color={category.color}
                onEdit={() => openEditModal(category)}
                onDelete={() => handleDelete(category.id)}
              />
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        title={modalState.type === 'add' ? '카테고리 추가' : '카테고리 수정'}
        onSave={handleSave}
        initialData={modalState.initialData}
      />
    </div>
  );
};

export default BudgetCategory;