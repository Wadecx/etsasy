"use client";
import { Link, useTransitionRouter } from "next-view-transitions";
import Image from "next/image";
import { useState } from "react";
import { loginUser } from "@/lib/api";
import { setAuthToken, decodeJWT, setUserData } from "@/lib/auth";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useTransitionRouter();

  const signin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await loginUser({ email, password });
      console.log("Connexion réussie:", result);

      // Extraire le token de la réponse
      // L'API peut retourner soit { token: "...", id: 2 } soit directement le token
      let token: string;

      if (typeof result === 'string') {
        // Si result est déjà une string, c'est le token
        token = result;
      } else if (result.token && typeof result.token === 'string') {
        // Si result est un objet avec une propriété token (cas actuel)
        token = result.token;
      } else if (result.encodedHeader && result.encodedPayload) {
        // Ancien format: construire le token
        token = `${result.encodedHeader}.${result.encodedPayload}.${result.rawSignature || ''}`;
      } else {
        throw new Error("Token non trouvé dans la réponse");
      }

      // Stocker UNIQUEMENT le token JWT (pas l'objet complet)
      console.log("🔑 Token à stocker:", token);
      console.log("🔑 Longueur du token:", token.length);
      setAuthToken(token);

      // Décoder le JWT pour récupérer les infos utilisateur
      const userData = decodeJWT(token);
      console.log("User data décodé:", userData);

      if (userData) {
        // L'ID utilisateur peut venir de la réponse API (result.id) ou du JWT (userData.sub)
        const userId = (typeof result === 'object' && result.id) || userData.sub || userData.id || userData.userId || null;

        // Essayer d'extraire le nom depuis différents champs du JWT
        const claimsName = userData['http://schemas.xmlsoap.org/ws/2005/05/identity/claims/name'];
        let userName = userData.nom || userData.name;

        // Si le nom n'est pas trouvé, utiliser l'email ou extraire depuis claims
        if (!userName) {
          if (claimsName && claimsName !== email) {
            // Si le claim name est différent de l'email, c'est probablement le nom
            userName = claimsName;
          } else {
            // Sinon, utiliser la partie avant @ de l'email
            userName = email.split('@')[0];
          }
        }

        setUserData({
          ...userData,
          nom: userName,
          mail: email,
          id: userId,
          sub: userId, // Garder aussi le champ 'sub' pour compatibilité
        });
      }

      // Rediriger vers la page d'accueil
      router.push('/');
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erreur de connexion");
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
          <h2 className="text-[#ac6f33] text-5xl font-black">Welcome Back</h2>
          {error && (
            <div className="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl">
              {error}
            </div>
          )}
          <form onSubmit={signin} className=" mt-12 flex flex-col gap-8">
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
              type="password"
              id="password"
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="bg-[#F5F7FB] w-full py-3 px-4 rounded-xl shadow-md text-gray-600 placeholder-gray-400 focus:outline-none focus:ring-0"
            />
            <div className="flex justify-between">
              <div className="flex gap-2">
                <input type="checkbox" name="remember" id="remember" />
                <label htmlFor="">Se souvenir de moi</label>
              </div>
            </div>

            <input
              type="submit"
              value={loading ? "Connexion..." : "Sign In"}
              disabled={loading}
              className="text-xl text-white bg-[#ac6f33] rounded-xl px-4 py-2 font-black shadow-xl hover:bg-[#ac7f01] transition duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
            />
          </form>
          <Link href="/create-account" className="text-center mt-4">Créer un compte</Link>
        </div>
      </div>
    </div>
  );
};
