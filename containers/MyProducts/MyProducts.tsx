"use client";
import { useEffect, useState } from "react";
import { useTransitionRouter } from "next-view-transitions";
import Image from "next/image";
import { getUserProducts, deleteProduct } from "@/lib/api";
import { isAuthenticated, getUserData } from "@/lib/auth";
import { Product } from "@/types/product";
import { getCategoryColor } from "@/lib/categories";

export const MyProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteLoading, setDeleteLoading] = useState<number | null>(null);
  const router = useTransitionRouter();

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push("/login");
      return;
    }

    loadProducts();
  }, [router]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await getUserProducts();
      setProducts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors du chargement des produits");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (productId: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer ce produit ?")) {
      return;
    }

    try {
      setDeleteLoading(productId);
      await deleteProduct(productId);
      // Retirer le produit de la liste
      setProducts(products.filter(p => p.id !== productId));
    } catch (err) {
      alert(err instanceof Error ? err.message : "Erreur lors de la suppression");
    } finally {
      setDeleteLoading(null);
    }
  };

  const userData = getUserData();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-2xl text-[#ac6f33]">Chargement de vos produits...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <div className="text-red-600 text-xl">{error}</div>
        <button
          onClick={() => router.push("/")}
          className="bg-[#ac6f33] text-white px-6 py-2 rounded-xl hover:bg-[#ac7f01]"
        >
          Retour à l'accueil
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              alt="Logo Etsasy"
              src="/assets/images/etsasy.png"
              width={80}
              height={80}
            />
            <h1 className="text-2xl font-black text-[#ac6f33]">Mes Produits</h1>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => router.push("/")}
              className="text-gray-700 hover:text-[#ac6f33] font-semibold"
            >
              Retour
            </button>
            <button
              onClick={() => router.push("/create-product")}
              className="bg-[#ac6f33] text-white px-4 py-2 rounded-xl hover:bg-[#ac7f01] transition font-semibold"
            >
              + Nouveau produit
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-12 px-8">
        <div className="mb-8">
          <h2 className="text-4xl font-black text-[#ac6f33]">Mes Produits</h2>
          <p className="text-gray-600 mt-2">
            Vous avez {products.length} produit{products.length !== 1 ? 's' : ''}
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📦</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">
              Aucun produit pour le moment
            </h3>
            <p className="text-gray-500 mb-6">
              Commencez par créer votre premier produit !
            </p>
            <button
              onClick={() => router.push("/create-product")}
              className="bg-[#ac6f33] text-white px-6 py-3 rounded-xl hover:bg-[#ac7f01] transition font-bold"
            >
              Créer un produit
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                <div className="relative h-48 bg-gradient-to-br from-[#ac6f33] to-[#ac7f01] flex items-center justify-center">
                  {product.imagePath ? (
                    <Image
                      src={`${process.env.NEXT_PUBLIC_API_URL}/${product.imagePath}`}
                      alt={product.nom}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <span className="text-white text-6xl font-bold">
                      {product.nom.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-[#ac6f33] mb-2">{product.nom}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black text-[#ac6f33]">{product.prix} €</span>
                    <div className={`bg-gradient-to-r ${getCategoryColor(product.categorie)} px-3 py-1 rounded-full shadow-md`}>
                      <span className="text-xs font-bold text-white">{product.categorie}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => router.push(`/edit-product/${product.id}`)}
                      className="flex-1 text-white py-2 rounded-xl hover:bg-blue-600 transition font-bold"
                    >
                      Modifier
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      disabled={deleteLoading === product.id}
                      className="flex-1 bg-orange-400 text-white py-2 rounded-xl hover:bg-red-600 transition font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {deleteLoading === product.id ? "..." : "Supprimer"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
