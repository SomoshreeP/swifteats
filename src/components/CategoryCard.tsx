import { Category } from '@/data/mockData';

interface CategoryCardProps {
  category: Category;
  isActive?: boolean;
  onClick?: () => void;
}

export function CategoryCard({ category, isActive, onClick }: CategoryCardProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 min-w-[90px] ${
        isActive
          ? 'border-primary bg-primary/10 shadow-md'
          : 'border-transparent bg-card card-shadow hover:border-primary/30 hover:shadow-lg'
      }`}
    >
      <span className="text-3xl">{category.icon}</span>
      <span className={`text-sm font-medium ${isActive ? 'text-primary' : 'text-foreground'}`}>
        {category.name}
      </span>
    </button>
  );
}
