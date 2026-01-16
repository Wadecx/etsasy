"use client";
import { useState } from "react";
import { useTransitionRouter } from "next-view-transitions";
import Image from "next/image";
import { createProduct } from "@/lib/api";
import { isAuthenticated, getUserData } from "@/lib/auth";
import { categoryOptions } from "@/lib/categories";

export const CreateProduct = () => {
  const [nom, setNom] = useState("");
  const [description, setDescription] = useState("");
  const [prix, setPrix] = useState("");
  const [categorie, setCategorie] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useTransitionRouter();

  // Vérifier l'authentification
  if (!isAuthenticated()) {
    router.push("/login");
    return null;
  }

  const userData = getUserData();

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Vérifier le type de fichier
    if (!file.type.startsWith('image/')) {
      setError("Veuillez sélectionner une image valide");
      return;
    }

    // Vérifier la taille (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("L'image ne doit pas dépasser 5MB");
      return;
    }

    // Stocker le fichier directement
    setImageFile(file);

    // Créer un aperçu pour l'affichage
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    // Validation
    if (!nom || !description || !prix || !categorie) {
      setError("Tous les champs sont obligatoires");
      return;
    }

    const prixNum = parseFloat(prix);

    if (isNaN(prixNum) || prixNum <= 0) {
      setError("Le prix doit être un nombre positif");
      return;
    }

    if (!categorie) {
      setError("Veuillez sélectionner une catégorie");
      return;
    }

    setLoading(true);

    try {
      await createProduct({
        nom,
        description,
        prix: prixNum,
        categorie: categorie, // categorie est maintenant un string
        imageFile: imageFile, // Envoyer l'image en base64
      });

      setSuccess(true);
      // Réinitialiser le formulaire
      setNom("");
      setDescription("");
      setPrix("");
      setCategorie("");
      setImageFile(null);
      setImagePreview(null);

      // Rediriger vers la page d'accueil après 2 secondes
      setTimeout(() => {
        router.push("/");
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de la création du produit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header simplifié */}
      <header className="bg-white shadow-md px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Image
              alt="Logo Etsasy"
              src="/assets/images/etsasy.png"
              width={80}
              height={80}
            />
            <h1 className="text-2xl font-black text-[#ac6f33]">Créer un produit</h1>
          </div>
          <button
            onClick={() => router.push("/")}
            className="text-gray-700 hover:text-[#ac6f33] font-semibold"
          >
            Retour
          </button>
        </div>
      </header>

      {/* Formulaire */}
      <main className="max-w-2xl mx-auto py-12 px-8">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-black text-[#ac6f33] mb-6">
            Nouveau produit
          </h2>

          {error && (
            <div className="mb-6 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl">
              Produit créé avec succès ! Redirection...
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="nom" className="block text-gray-700 font-semibold mb-2">
                Nom du produit *
              </label>
              <input
                type="text"
                id="nom"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="Ex: Smartphone XYZ"
                required
                className="w-full bg-[#F5F7FB] py-3 px-4 rounded-xl shadow-md text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ac6f33]"
              />
            </div>

            <div>
              <label htmlFor="description" className="block text-gray-700 font-semibold mb-2">
                Description *
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Décrivez votre produit..."
                required
                rows={4}
                className="w-full bg-[#F5F7FB] py-3 px-4 rounded-xl shadow-md text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ac6f33] resize-none"
              />
            </div>

            <div>
              <label htmlFor="image" className="block text-gray-700 font-semibold mb-2">
                Image du produit (optionnel)
              </label>
              <input
                type="file"
                id="image"
                accept="image/*"
                onChange={handleImageChange}
                className="w-full bg-[#F5F7FB] py-3 px-4 rounded-xl shadow-md text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#ac6f33] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#ac6f33] file:text-white hover:file:bg-[#ac7f01] file:cursor-pointer"
              />
              {imagePreview && (
                <div className="mt-4">
                  <p className="text-sm text-gray-600 mb-2">Aperçu:</p>
                  <div className="relative w-full h-48 rounded-xl overflow-hidden">
                    <Image
                      src={imagePreview}
                      alt="Aperçu"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="prix" className="block text-gray-700 font-semibold mb-2">
                  Prix (€) *
                </label>
                <input
                  type="number"
                  id="prix"
                  value={prix}
                  onChange={(e) => setPrix(e.target.value)}
                  placeholder="5000"
                  required
                  min="0"
                  step="0.01"
                  className="w-full bg-[#F5F7FB] py-3 px-4 rounded-xl shadow-md text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ac6f33]"
                />
              </div>

              <div>
                <label htmlFor="categorie" className="block text-gray-700 font-semibold mb-2">
                  Catégorie *
                </label>
                <select
                  id="categorie"
                  value={categorie}
                  onChange={(e) => setCategorie(e.target.value)}
                  required
                  className="w-full bg-[#F5F7FB] py-3 px-4 rounded-xl shadow-md text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#ac6f33]"
                >
                  <option value="">Sélectionnez une catégorie</option>
                  {categoryOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                disabled={loading}
                className="w-full text-xl text-white bg-[#ac6f33] rounded-xl px-4 py-3 font-black shadow-xl hover:bg-[#ac7f01] transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Création en cours..." : "Créer le produit"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};
