"use client";
import { Link, useTransitionRouter } from "next-view-transitions";
import Image from "next/image";
import { useState } from "react";
import { registerUser } from "@/lib/api";

export const Create = () => {
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useTransitionRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Vérifier que les mots de passe correspondent
    if (password !== confirmPassword) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    setLoading(true);

    try {
      const result = await registerUser({ email, username, password });
      console.log("Inscription réussie:", result);

      // Afficher un message de succès
      setSuccess(true);

      // Rediriger vers la page de login après 2 secondes
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur lors de l'inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen md:items-center">
      <div className="relative w-1/3 h-full md:flex hidden">
        <Image
          src="/assets/images/loginimg.png"
          alt=""
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="flex flex-col flex-1 items-center">
        <Image
          alt="Logo Etsasy"
          src="/assets/images/etsasy.png"
          width={200}
          height={200}
        />
        <div className="flex justify-center flex-col mt-24">
          <h2 className="text-[#ac6f33] text-5xl font-black">Créer un compte</h2>
          {error && (
            <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl">
              {error}
            </div>
          )}
          {success && (
            <div className="mt-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-xl">
              Inscription réussie ! Redirection vers la page de connexion...
            </div>
          )}
          <form onSubmit={handleRegister} className="mt-12 flex flex-col gap-8">
            <input
              type="email"
              id="email"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-[#F5F7FB] w-full py-3 px-4 rounded-xl shadow-md text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-0"
            />
            <input
              type="text"
              id="username"
              placeholder="Nom d'utilisateur"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="bg-[#F5F7FB] w-full py-3 px-4 rounded-xl shadow-md text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-0"
            />
            <input
              type="password"
              id="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-[#F5F7FB] w-full py-3 px-4 rounded-xl shadow-md text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-0"
            />
            <input
              type="password"
              id="confirmPassword"
              placeholder="Confirmer le mot de passe"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="bg-[#F5F7FB] w-full py-3 px-4 rounded-xl shadow-md text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-0"
            />

            <input
              type="submit"
              value={loading ? "Inscription..." : "S'inscrire"}
              disabled={loading}
              className="text-xl text-white bg-[#ac6f33] rounded-xl px-4 py-2 font-black shadow-xl hover:bg-[#ac7f01] transition duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </form>
          <Link href="/login" className="text-center mt-4">
            Déjà un compte ? Se connecter
          </Link>
        </div>
      </div>
    </div>
  );
};
