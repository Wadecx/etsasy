"use client";
import { EnumCategories, getCategoryColor } from "@/lib/categories";

interface FilterProps {
  selectedCategories: string[];
  onCategoryChange: (categories: string[]) => void;
  minPrice: number;
  maxPrice: number;
  onPriceChange: (min: number, max: number) => void;
  onReset: () => void;
}

const categories = [
  EnumCategories.Artisanal,
  EnumCategories.Electronique,
  EnumCategories.Industriel,
  EnumCategories.Autres,
];

export const Filter = ({
  selectedCategories = [],
  onCategoryChange,
  minPrice = 0,
  maxPrice = 0,
  onPriceChange,
  onReset,
}: FilterProps) => {
  const handleCategoryToggle = (category: string) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter((c) => c !== category));
    } else {
      onCategoryChange([...selectedCategories, category]);
    }
  };

  const handleSelectAll = () => {
    if (selectedCategories.length === categories.length) {
      onCategoryChange([]);
    } else {
      onCategoryChange(categories);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24 border-2 border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-black text-[#ac6f33] flex items-center gap-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          Filtres
        </h2>
        <button
          onClick={onReset}
          className="text-sm text-gray-500 hover:text-[#ac6f33] font-semibold transition-colors"
        >
          Réinitialiser
        </button>
      </div>

      {/* Catégories */}
      <div className="mb-6">
        <h3 className="font-bold text-gray-700 mb-3 flex items-center justify-between">
          Catégories
          <button
            onClick={handleSelectAll}
            className="text-xs text-[#ac6f33] hover:underline"
          >
            {selectedCategories.length === categories.length ? "Tout désélectionner" : "Tout sélectionner"}
          </button>
        </h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <label
              key={category}
              className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors group"
            >
              <div className="relative">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryToggle(category)}
                  className="w-5 h-5 rounded border-2 border-gray-300 text-[#ac6f33] focus:ring-2 focus:ring-[#ac6f33] focus:ring-offset-0 cursor-pointer"
                />
              </div>
              <div className={`flex-1 bg-gradient-to-r ${getCategoryColor(category)} px-3 py-1.5 rounded-lg shadow-sm group-hover:shadow-md transition-shadow`}>
                <span className="text-sm font-bold text-white">{category}</span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Prix */}
      <div>
        <h3 className="font-bold text-gray-700 mb-3">Prix (€)</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-600 mb-1">Min</label>
              <input
                type="number"
                value={minPrice}
                onChange={(e) => onPriceChange(Number(e.target.value), maxPrice)}
                min="0"
                className="w-full bg-[#F5F7FB] py-2 px-3 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#ac6f33] shadow-sm"
                placeholder="0"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-600 mb-1">Max</label>
              <input
                type="number"
                value={maxPrice || ''}
                onChange={(e) => onPriceChange(minPrice, Number(e.target.value))}
                min="0"
                className="w-full bg-[#F5F7FB] py-2 px-3 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#ac6f33] shadow-sm"
                placeholder="∞"
              />
            </div>
          </div>

          {/* Affichage de la fourchette */}
          <div className="bg-gradient-to-r from-[#ac6f33]/10 to-[#ac7f01]/10 rounded-lg p-3 border border-[#ac6f33]/20">
            <p className="text-sm text-gray-600 text-center">
              <span className="font-bold text-[#ac6f33]">{minPrice}€</span>
              {" - "}
              <span className="font-bold text-[#ac6f33]">{maxPrice || '∞'}€</span>
            </p>
          </div>
        </div>
      </div>

      {/* Nombre de filtres actifs */}
      {(selectedCategories.length > 0 || minPrice > 0 || maxPrice > 0) && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <div className="bg-[#ac6f33] text-white rounded-lg py-2 px-4 text-center font-bold text-sm shadow-md">
            {selectedCategories.length > 0 && `${selectedCategories.length} catégorie${selectedCategories.length > 1 ? 's' : ''}`}
            {selectedCategories.length > 0 && (minPrice > 0 || maxPrice > 0) && ' • '}
            {(minPrice > 0 || maxPrice > 0) && 'Prix filtré'}
          </div>
        </div>
      )}
    </div>
  );
};
