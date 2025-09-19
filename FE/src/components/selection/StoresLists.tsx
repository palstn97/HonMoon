// src/components/selection/StoresLists.tsx
// CSS Modules와 함께 사용하려면 StoresLists.module.css 파일이 필요합니다

interface Category {
  id: string;
  name: string;
  vendorCount: number;
}

interface StoresListsProps {
  title?: string;
  categories?: Category[];
  selectedCategory?: string | null;
  onCategoryClick?: (categoryId: string, category: Category) => void;
  className?: string;
}

export default function StoresLists({ 
  title = "업체 종류",
  categories = [],
  selectedCategory = null,
  onCategoryClick = () => {},
  className = ""
}: StoresListsProps) {
  
  const CategoryItem = ({ category, isSelected }: { category: Category; isSelected: boolean }) => {
    return (
      <div
        className={`
          flex items-center justify-between cursor-pointer transition-all duration-200 
          border border-gray-200 rounded-lg hover:bg-gray-50
          ${isSelected ? 'bg-yellow-200' : 'bg-white'}
        `}
        style={{ 
          padding: '12px 16px',
          marginBottom: '8px',
          minHeight: '44px'
        }}
        onClick={() => onCategoryClick(category.id, category)}
      >
        <span className="text-sm text-gray-800">
          {category.name}
        </span>
        <span className="text-sm text-gray-600">
          {category.vendorCount}
        </span>
      </div>
    );
  };

  return (
    <div 
      className={`bg-white rounded-lg border border-gray-200 shadow-sm ${className}`}
      style={{ width: '220px' }}
    >
      {/* Header */}
      <div className="border-b border-gray-100" style={{ padding: '12px 16px' }}>
        <h2 className="text-sm font-medium text-gray-900" style={{ margin: 0 }}>
          {title}
        </h2>
      </div>
      
      {/* Categories List */}
      <div style={{ padding: '16px' }}>
        {categories.map((category) => (
          <CategoryItem
            key={category.id}
            category={category}
            isSelected={selectedCategory === category.id}
          />
        ))}
        
        {categories.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p className="text-sm">선택된 카테고리가 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}