"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

//usuario de prueba mientras el backend no tenga login
const USUARIO_DEMO = {
  nombre: "Jared Rojas",
  correo: "u23230223@utp.edu.pe",
  clave: "123456",
};

export default function Login() {
  const router = useRouter();
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");

  function iniciarSesion(e: React.FormEvent) {
    e.preventDefault();

    if (!correo.endsWith("@utp.edu.pe")) {
      setError("Usa tu correo institucional (@utp.edu.pe).");
      return;
    }
    if (correo !== USUARIO_DEMO.correo || clave !== USUARIO_DEMO.clave) {
      setError("Correo o contraseña incorrectos.");
      return;
    }

    localStorage.setItem(
      "practimentor-usuario",
      JSON.stringify({ nombre: USUARIO_DEMO.nombre, correo }),
    );
    router.push("/panel");
  }

  return (
    <main className="flex flex-1 items-center justify-center px-6 py-20">
      <div className="w-full max-w-sm">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          PractiMentor
        </Link>
        <h1 className="mt-8 text-3xl font-semibold tracking-tight">
          Inicia sesión
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Entra con tu correo de la UTP para ver tu plan.
        </p>

        <form onSubmit={iniciarSesion} className="mt-8 space-y-5">
          <div>
            <label htmlFor="correo" className="block text-sm font-medium">
              Correo institucional
            </label>
            <input
              id="correo"
              type="email"
              required
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              placeholder="u12345678@utp.edu.pe"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 dark:border-slate-700"
            />
          </div>

          <div>
            <label htmlFor="clave" className="block text-sm font-medium">
              Contraseña
            </label>
            <input
              id="clave"
              type="password"
              required
              value={clave}
              onChange={(e) => setClave(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 dark:border-slate-700"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-600 dark:text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
          >
            Iniciar sesión
          </button>
        </form>

        <p className="mt-6 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          Cuenta de prueba: <strong>u23230223@utp.edu.pe</strong> /{" "}
          <strong>123456</strong>
        </p>
      </div>
    </main>
  );
}