"use client"
import { ChangeEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "./store/useAuthStore";

export default function Home() {

  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string>("");
  const { loading, login, user, me } = useAuthStore();

  const router = useRouter();

  // 1. Efecto de "Carga Inicial" (Solo una vez)
  useEffect(() => {
    me();
  }, []) // <--- Array vacío es CLAVE para evitar el loop

  // 2. Efecto de "Redirección" (Cada vez que user cambie)
  useEffect(() => {
    if (user && user.id) {
      router.push('/dashboard')
    }
  }, [user, router])

  const submitLogin = () => {
    if (!email) {
      return setError("El nombre de usuario es obligatorio")
    }
    if (!password) {
      return setError("La contraseña de usuario es obligatorio")
    }
    login(email, password)
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="border p-3 border-[#a8a8a8] min-w-72">
        <h2 className="font-bold mb-3 text-center uppercase">Iniciar sesion</h2>
        <div>
          <div className="mb-3">
            <label className="block" htmlFor="">Ingresar su usuario</label>
            <input value={email} onChange={(e: ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)} className="p-3 mt-1 border w-full border-[#a8a8a8] rounded-xl" type="text" placeholder="Ingrese su usuario" />
          </div>
          <div className="mb-3">
            <label className="block" htmlFor="">Ingrese su contraseña</label>
            <input type="password" value={password} onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} className="p-3 border w-full border-[#a8a8a8] rounded-xl" placeholder="Ingrese su usuario" />
          </div>
          <div>
            {error && <p className="bg-[#d42929] text-white p-2 w-full mb-3 rounded-xl">{error}</p>}
          </div>
          <div>
            <button onClick={submitLogin} className="cursor-pointer bg-[#222] text-white p-3 w-full rounded-xl">{loading ? "Verificando" : "Iniciar sesion"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
