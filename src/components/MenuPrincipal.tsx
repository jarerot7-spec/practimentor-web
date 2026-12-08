"use client";

import Link from "next/link";
import { useState } from "react";

const enlaces = [
  { texto: "Cómo funciona", href: "#como-funciona" },
  { texto: "Agentes", href: "#agentes" },
  { texto: "Principios", href: "#principios" },
];

export default function MenuPrincipal() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="border-b border-slate-200 dark:border-slate-800">
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4"
      >
        <span className="text-lg font-semibold tracking-tight">PractiMentor</span>

        {/* Menú en pantallas grandes */}
        <div className="hidden items-center gap-6 text-sm md:flex">
          <ul className="flex gap-6">
            {enlaces.map((e) => (
              <li key={e.href}>
                <a
                  href={e.href}
                  className="text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
                >
                  {e.texto}
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="/login"
            className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
          >
            Iniciar sesión
          </Link>
        </div>

        {/* Botón hamburguesa en pantallas pequeñas */}
        <button
          type="button"
          onClick={() => setAbierto(!abierto)}
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          className="rounded-lg p-2 hover:bg-slate-100 md:hidden dark:hover:bg-slate-800"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {abierto ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Menú desplegable en pantallas pequeñas */}
      {abierto && (
        <div className="border-t border-slate-200 px-6 py-4 md:hidden dark:border-slate-800">
          <ul className="flex flex-col gap-1 text-sm">
            {enlaces.map((e) => (
              <li key={e.href}>
                <a
                  href={e.href}
                  onClick={() => setAbierto(false)}
                  className="block rounded-lg px-3 py-2 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
                >
                  {e.texto}
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="/login"
            className="mt-3 block rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-medium text-white hover:bg-indigo-700"
          >
            Iniciar sesión
          </Link>
        </div>
      )}
    </header>
  );
}