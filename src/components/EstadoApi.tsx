"use client";

import { useEffect, useState } from "react";
import { consultarSalud } from "@/lib/api";

type Estado = "verificando" | "en-linea" | "fuera-de-linea";

const estilos: Record<Estado, { texto: string; punto: string }> = {
  verificando: { texto: "API: verificando...", punto: "bg-slate-400" },
  "en-linea": { texto: "API: en línea", punto: "bg-emerald-500" },
  "fuera-de-linea": { texto: "API: fuera de línea", punto: "bg-red-500" },
};

export default function EstadoApi() {
  const [estado, setEstado] = useState<Estado>("verificando");

  useEffect(() => {
    let activo = true;
    const revisar = () =>
      consultarSalud().then((ok) => {
        if (activo) setEstado(ok ? "en-linea" : "fuera-de-linea");
      });
    revisar();
    // Vuelve a revisar cada 30 segundos
    const intervalo = setInterval(revisar, 30000);
    return () => {
      activo = false;
      clearInterval(intervalo);
    };
  }, []);

  const { texto, punto } = estilos[estado];
  return (
    <span className="flex items-center gap-2 rounded-full border border-slate-300 px-3 py-1 text-xs dark:border-slate-700">
      <span className={`h-2 w-2 rounded-full ${punto}`} />
      {texto}
    </span>
  );
}
