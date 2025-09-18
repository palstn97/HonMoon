// src/components/selection/StoresLists.tsx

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
    const baseClasses = "flex items-center justify-between px-4 py-3 cursor-pointer transition-all duration-200 rounded-lg";
    const selectedClasses = isSelected 
      ? "bg-yellow-200" 
      : "hover:bg-gray-50";
    
    return (
      <div
        className={`${baseClasses} ${selectedClasses}`}
        onClick={() => onCategoryClick(category.id, category)}
      >
        <span className="font-medium text-gray-700">
          {category.name}
        </span>
        <span className="text-sm text-gray-500">
          {category.vendorCount}
        </span>
      </div>
    );
  };

  return (
    <div className={`bg-white rounded-lg border border-gray-200 ${className}`}>
      <div className="p-4 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
      </div>
      
      <div className="p-4 space-y-2">
        {categories.map(category => (
          <CategoryItem
            key={category.id}
            category={category}
            isSelected={selectedCategory === category.id}
          />
        ))}
        
        {categories.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <p>선택된 카테고리가 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}
// 테일윈드가 먹혔으면 좋겠다