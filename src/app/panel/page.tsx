"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import EstadoApi from "@/components/EstadoApi";

type Usuario = { nombre: string; correo: string };

const ciclo = [
  "Perfil",
  "Brecha",
  "Plan",
  "Práctica diaria",
  "Evidencia",
  "Oferta relevante",
  "Seguimiento",
];

//Por ahora el avance es de prueba: los 2 primeros pasos completos
const pasosCompletos = 2;

const agentes = [
  {
    titulo: "Diagnóstico de perfil",
    texto: "Detecta tus fortalezas, tus brechas y los datos que aún no registraste.",
    ruta: "/panel/perfil",
  },
  {
    titulo: "Mejora de CV",
    texto: "Propone cambios sección por sección. Tú revisas y decides cuáles aplicar.",
    ruta: "/panel/cv",
  },
  {
    titulo: "Simulación de entrevista",
    texto: "Practica con un entrevistador simulado y recibe retroalimentación por criterio.",
    ruta: "/panel/entrevista",
  },
  {
    titulo: "Habilidades blandas",
    texto: "Entrena comunicación, negociación y manejo de conflictos con escenarios de rol.",
    ruta: "/panel/habilidades",
  },
];

export default function Panel() {
  const router = useRouter();
  const [usuario, setUsuario] = useState<Usuario | null>(null);

  //Si no hay sesión guardada, vuelve al login
  useEffect(() => {
    const guardado = localStorage.getItem("practimentor-usuario");
    if (!guardado) {
      router.replace("/login");
      return;
    }
    //eslint-disable-next-line react-hooks/set-state-in-effect
    setUsuario(JSON.parse(guardado));
  }, [router]);

  function cerrarSesion() {
    localStorage.removeItem("practimentor-usuario");
    router.push("/login");
  }

  if (!usuario) return null;

  const porcentaje = Math.round((pasosCompletos / ciclo.length) * 100);

  return (
    <>
      <header className="border-b border-slate-200 dark:border-slate-800">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/panel" className="text-lg font-semibold tracking-tight">
            PractiMentor
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <EstadoApi />
            <span className="hidden text-slate-600 sm:inline dark:text-slate-300">
              {usuario.correo}
            </span>
            <button
              onClick={cerrarSesion}
              className="rounded-lg border border-slate-300 px-4 py-2 font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
            >
              Cerrar sesión
            </button>
          </div>
        </nav>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-6 py-12">
          <p className="mb-2 text-sm font-medium uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
            Tu panel
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Hola, {usuario.nombre.split(" ")[0]}
          </h1>
          <p className="mt-3 text-slate-600 dark:text-slate-300">
            Así va tu camino hacia tu primera práctica.
          </p>
        </section>

        <section className="border-t border-slate-200 bg-slate-50 py-12 dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto max-w-5xl px-6">
            <div className="flex items-end justify-between">
              <h2 className="text-xl font-semibold tracking-tight">Tu ciclo</h2>
              <span className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                {porcentaje}% completado
              </span>
            </div>
            <div className="mt-4 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-2 rounded-full bg-indigo-600"
                style={{ width: `${porcentaje}%` }}
              />
            </div>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {ciclo.map((paso, i) => {
                const hecho = i < pasosCompletos;
                return (
                  <li
                    key={paso}
                    className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-950"
                  >
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                        hecho
                          ? "bg-indigo-600 text-white"
                          : "border border-slate-300 text-slate-500 dark:border-slate-700"
                      }`}
                    >
                      {hecho ? "✓" : i + 1}
                    </span>
                    <span className="text-sm font-medium">{paso}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-12">
          <h2 className="text-xl font-semibold tracking-tight">Tus agentes</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {agentes.map((a) => (
              <Link
                key={a.titulo}
                href={a.ruta}
                className="rounded-xl border border-slate-200 p-6 transition hover:border-indigo-600 dark:border-slate-800 dark:hover:border-indigo-400"
              >
                <h3 className="text-lg font-semibold">{a.titulo}</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{a.texto}</p>
                <span className="mt-4 inline-block text-sm font-medium text-indigo-600 dark:text-indigo-400">
                  Abrir →
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}