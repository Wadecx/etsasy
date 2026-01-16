// Énumération des catégories de produits
export enum EnumCategories {
  Artisanal = "Artisanal",
  Electronique = "Electronique",
  Industriel = "Industriel",
  Autres = "Autres"
}

// Fonction pour obtenir la couleur du badge de catégorie à partir du nom
export function getCategoryColor(categoryName: string): string {
  switch (categoryName) {
    case EnumCategories.Artisanal:
      return "from-amber-500 to-orange-600";
    case EnumCategories.Electronique:
      return "from-blue-500 to-indigo-600";
    case EnumCategories.Industriel:
      return "from-gray-600 to-slate-700";
    case EnumCategories.Autres:
      return "from-purple-500 to-pink-600";
    default:
      return "from-gray-400 to-gray-500";
  }
}

// Liste de toutes les catégories disponibles pour les sélecteurs
export const categoryOptions = [
  { value: EnumCategories.Artisanal, label: "Artisanal" },
  { value: EnumCategories.Electronique, label: "Électronique" },
  { value: EnumCategories.Industriel, label: "Industriel" },
  { value: EnumCategories.Autres, label: "Autres" },
];
