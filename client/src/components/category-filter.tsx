import { Button } from "@/components/ui/button";
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from "@shared/schema";

interface CategoryFilterProps {
  selectedCategory: string | null;
  onCategoryChange: (category: string | null) => void;
}

export function CategoryFilter({
  selectedCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  const allCategories = [
    ...EXPENSE_CATEGORIES.map((c) => ({ ...c, type: "expense" as const, uniqueKey: `expense-${c.value}` })),
    ...INCOME_CATEGORIES.map((c) => ({ ...c, type: "income" as const, uniqueKey: `income-${c.value}` })),
  ];

  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant={selectedCategory === null ? "default" : "outline"}
        size="sm"
        onClick={() => onCategoryChange(null)}
        data-testid="filter-all"
      >
        Все
      </Button>
      {allCategories.map((category) => (
        <Button
          key={category.uniqueKey}
          variant={selectedCategory === category.value ? "default" : "outline"}
          size="sm"
          onClick={() => onCategoryChange(category.value)}
          data-testid={`filter-${category.value}`}
        >
          {category.label}
        </Button>
      ))}
    </div>
  );
}
