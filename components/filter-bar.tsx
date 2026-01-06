"use client"
import { Button } from "@/components/ui/button"

interface FilterBarProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

const categories = ["すべて", "Web", "アプリ", "ゲーム", "その他"]

export function FilterBar({ selectedCategory, onCategoryChange }: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-2 items-center">
      {categories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? "default" : "outline"}
          size="sm"
          onClick={() => onCategoryChange(category)}
          className="h-9 px-4 rounded-md text-sm font-normal"
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
