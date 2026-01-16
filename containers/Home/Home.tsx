"use client";
import { useEffect, useState, useMemo } from "react";
import { useTransitionRouter } from "next-view-transitions";
import Image from "next/image";
import { getProducts } from "@/lib/api";
import { isAuthenticated, getUserData } from "@/lib/auth";
import { Product } from "@/types/product";
import { useCart } from "@/contexts/CartContext";
import { Cart } from "@/components/Cart/Cart";
import { getCategoryColor } from "@/lib/categories";
import { Filter } from "./Filter";

export const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // États pour les filtres
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);

  const router = useTransitionRouter();
  const { cart, addToCart, setIsCartOpen } = useCart();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }

    // Charger les produits
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Erreur lors du chargement des produits");
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, [router]);

  const userData = getUserData();

  // Filtrer les produits
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Filtre par catégorie
      if (selectedCategories.length > 0 && !selectedCategories.includes(product.categorie)) {
        return false;
      }

      // Filtre par prix minimum
      if (minPrice > 0 && product.prix < minPrice) {
        return false;
      }

      // Filtre par prix maximum
      if (maxPrice > 0 && product.prix > maxPrice) {
        return false;
      }

      return true;
    });
  }, [products, selectedCategories, minPrice, maxPrice]);

  // Fonctions de gestion des filtres
  const handleCategoryChange = (categories: string[]) => {
    setSelectedCategories(categories);
  };

  const handlePriceChange = (min: number, max: number) => {
    setMinPrice(min);
    setMaxPrice(max);
  };

  const handleResetFilters = () => {
    setSelectedCategories([]);
    setMinPrice(0);
    setMaxPrice(0);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl text-[#ac6f33]">Chargement des produits...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <div className="text-red-600 text-xl">{error}</div>
        <button
          onClick={() => router.push("/login")}
          className="bg-[#ac6f33] text-white px-6 py-2 rounded-xl hover:bg-[#ac7f01]"
        >
          Retour à la connexion
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Cart />
      <header className="bg-white shadow-md px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Image
              alt="Logo Etsasy"
              src="/assets/images/etsasy.png"
              width={150}
              height={150}
            />
            <nav className="hidden md:flex gap-6">
              <button
                onClick={() => router.push("/")}
                className="text-gray-700 hover:text-[#ac6f33] font-semibold transition"
              >
                Produits
              </button>
              <button
                onClick={() => router.push("/create-product")}
                className="text-gray-700 hover:text-[#ac6f33] font-semibold transition"
              >
                Créer un produit
              </button>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {cart.totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {cart.totalItems}
                </span>
              )}
            </button>

            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 hover:bg-gray-100 px-3 py-2 rounded-lg transition"
              >
                <div className="w-10 h-10 bg-[#ac6f33] rounded-full flex items-center justify-center text-white font-bold">
                  {userData?.nom?.charAt(0).toUpperCase() || "U"}
                </div>
                <span className="text-gray-700 font-semibold hidden md:block">
                  {userData?.nom || "Utilisateur"}
                </span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`h-4 w-4 text-gray-700 transition-transform ${showProfileMenu ? 'rotate-180' : ''}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50">
                  <div className="px-4 py-3 border-b border-gray-200">
                    <p className="text-sm text-gray-500">Connecté en tant que</p>
                    <p className="font-semibold text-gray-900">{userData?.nom || "Utilisateur"}</p>
                    <p className="text-sm text-gray-500">{userData?.mail || ""}</p>
                  </div>
                  <button
                    onClick={() => router.push("/profile")}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition flex items-center gap-2"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-gray-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Mon profil
                  </button>
                  <button
                    onClick={() => router.push("/my-products")}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition flex items-center gap-2"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-gray-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                      />
                    </svg>
                    Mes produits
                  </button>
                  <div className="border-t border-gray-200 mt-2 pt-2">
                    <button
                      onClick={() => {
                        localStorage.clear();
                        router.push("/login");
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-red-50 transition flex items-center gap-2 text-red-600"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-5 w-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                        />
                      </svg>
                      Déconnexion
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#ac6f33] to-[#d4a574] mb-4 animate-fade-in">
            Découvrez Nos Produits
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Une sélection exceptionnelle de produits de qualité pour vous
          </p>
        </div>

        {/* Layout avec filtre et produits */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Filtres */}
          <div className="lg:col-span-1">
            <Filter
              selectedCategories={selectedCategories}
              onCategoryChange={handleCategoryChange}
              minPrice={minPrice}
              maxPrice={maxPrice}
              onPriceChange={handlePriceChange}
              onReset={handleResetFilters}
            />
          </div>

          {/* Produits */}
          <div className="lg:col-span-3">
            {/* Compteur de résultats */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-600">
                <span className="font-bold text-[#ac6f33]">{filteredProducts.length}</span>
                {' '}produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
              </p>
              {(selectedCategories.length > 0 || minPrice > 0 || maxPrice > 0) && (
                <button
                  onClick={handleResetFilters}
                  className="text-sm text-gray-500 hover:text-[#ac6f33] underline"
                >
                  Effacer les filtres
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20">
                <div className="w-32 h-32 bg-gradient-to-br from-[#ac6f33] to-[#d4a574] rounded-full flex items-center justify-center mb-6 shadow-2xl">
                  <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">Aucun produit trouvé</h3>
                <p className="text-gray-500 text-lg mb-4">Essayez d'ajuster vos filtres</p>
                <button
                  onClick={handleResetFilters}
                  className="bg-[#ac6f33] text-white px-6 py-2 rounded-xl hover:bg-[#ac7f01] transition font-bold"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                {/* Image du produit ou placeholder avec gradient */}
                <div className="relative h-56 bg-gradient-to-br from-[#ac6f33] via-[#c88f50] to-[#d4a574] flex items-center justify-center overflow-hidden">
                  {product.imagePath ? (
                    <Image
                      src={`${process.env.NEXT_PUBLIC_API_URL}/${product.imagePath}`}
                      alt={product.nom}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                      <span className="text-white text-7xl font-black opacity-90 group-hover:scale-110 transition-transform duration-300">
                        {product.nom.charAt(0).toUpperCase()}
                      </span>
                    </>
                  )}
                  {/* Badge catégorie */}
                  <div className={`absolute top-4 right-4 bg-gradient-to-r ${getCategoryColor(product.categorie)} px-4 py-2 rounded-full shadow-lg z-10`}>
                    <span className="text-xs font-bold text-white">{product.categorie}</span>
                  </div>
                </div>

                {/* Contenu */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-[#ac6f33] transition-colors">
                    {product.nom}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2 text-sm leading-relaxed">
                    {product.description}
                  </p>

                  {/* Prix */}
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-3xl font-black text-[#ac6f33]">
                      {product.prix.toLocaleString()}
                    </span>
                    <span className="text-lg font-semibold text-gray-500">€</span>
                  </div>

                  {/* Bouton */}
                  <button
                    onClick={() => {
                      addToCart(product);
                      setIsCartOpen(true);
                    }}
                    className="w-full bg-gradient-to-r from-[#ac6f33] to-[#c88f50] hover:from-[#c88f50] hover:to-[#ac6f33] text-white py-3 rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Ajouter au panier
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
          </div>
        </div>
      </main>
    </div>
  );
};
