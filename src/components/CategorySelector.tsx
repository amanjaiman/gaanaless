export type Category = "contemporary" | "oldies";

interface CategorySelectorProps {
  selectedCategory: Category;
  onSelectCategory: (category: Category) => void;
}

export const CategorySelector = ({
  selectedCategory,
  onSelectCategory,
}: CategorySelectorProps) => {
  return (
    <div className="flex gap-3 justify-center mb-10">
      <button
        onClick={() => onSelectCategory("contemporary")}
        className={`px-8 py-3 rounded-2xl font-semibold text-base tracking-tight transition-all border-2 ${
          selectedCategory === "contemporary"
            ? "bg-white text-zinc-900 border-white"
            : "bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700 hover:border-zinc-600"
        }`}
      >
        Contemporary
      </button>
      <button
        onClick={() => onSelectCategory("oldies")}
        className={`px-8 py-3 rounded-2xl font-semibold text-base tracking-tight transition-all border-2 ${
          selectedCategory === "oldies"
            ? "bg-white text-zinc-900 border-white"
            : "bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700 hover:border-zinc-600"
        }`}
      >
        Oldies
      </button>
    </div>
  );
};
