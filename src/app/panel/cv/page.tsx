"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Seccion = "perfil" | "experiencia" | "habilidades" | "educacion";
type Sugerencia = {
  id: number;
  seccion: Seccion;
  texto: string;
  estado: "pendiente" | "aceptada" | "descartada";
};

const nombres: Record<Seccion, string> = {
  perfil: "Perfil profesional",
  experiencia: "Experiencia y proyectos",
  habilidades: "Habilidades",
  educacion: "Educación",
};

//CV de ejemplo para que la demo no empiece vacía
const cvEjemplo: Record<Seccion, string> = {
  perfil: "Estudiante de Ingeniería de Sistemas. Me gusta la programación.",
  experiencia: "Hice una página web para un curso.",
  habilidades: "HTML, CSS, JavaScript",
  educacion: "Universidad Tecnológica del Perú - Ingeniería de Sistemas",
};

const verbosDeAccion = ["desarrollé", "implementé", "diseñé", "lideré", "creé", "optimicé", "desplegué"];

//simula el agente de IA con reglas simples (luego lo hará practimentor-ai)
function analizar(cv: Record<Seccion, string>): Omit<Sugerencia, "id" | "estado">[] {
  const s: Omit<Sugerencia, "id" | "estado">[] = [];
  const minus = (t: string) => t.toLowerCase();

  if (cv.perfil.trim().length < 120)
    s.push({ seccion: "perfil", texto: "Tu perfil es muy corto. Escribe 2 o 3 líneas: qué estudias, en qué ciclo estás y qué tipo de práctica buscas." });
  if (minus(cv.perfil).includes("me gusta"))
    s.push({ seccion: "perfil", texto: "Cambia \"me gusta\" por algo que demuestres, por ejemplo: \"con experiencia en proyectos web académicos\"." });

  if (!verbosDeAccion.some((v) => minus(cv.experiencia).includes(v)))
    s.push({ seccion: "experiencia", texto: "Empieza cada experiencia con un verbo de acción: desarrollé, implementé, diseñé, desplegué." });
  if (!/\d/.test(cv.experiencia))
    s.push({ seccion: "experiencia", texto: "Agrega un dato medible: cuántos usuarios, cuántas pantallas o en cuánto tiempo lo hiciste." });
  if (!minus(cv.experiencia).includes("github"))
    s.push({ seccion: "experiencia", texto: "Incluye el enlace de GitHub de tus proyectos para que puedan ver tu código." });

  if (cv.habilidades.split(",").filter((h) => h.trim()).length < 5)
    s.push({ seccion: "habilidades", texto: "Lista al menos 5 habilidades. Incluye herramientas que usas en tus cursos, como Git, GitHub o un framework." });
  if (!/ingl[eé]s/i.test(cv.habilidades))
    s.push({ seccion: "habilidades", texto: "Indica tu nivel de inglés (básico, intermedio o avanzado). Muchas ofertas lo piden." });

  if (!/ciclo/i.test(cv.educacion))
    s.push({ seccion: "educacion", texto: "Indica tu ciclo actual (por ejemplo, \"7.° ciclo\"). Las empresas lo usan para saber si puedes hacer prácticas." });

  return s;
}

export default function MejoraCV() {
  const router = useRouter();
  const [listo, setListo] = useState(false);
  const [cv, setCv] = useState(cvEjemplo);
  const [sugerencias, setSugerencias] = useState<Sugerencia[]>([]);
  const [analizando, setAnalizando] = useState(false);
  const [analizado, setAnalizado] = useState(false);

  //solo se entra con sesión iniciada
  useEffect(() => {
    if (!localStorage.getItem("practimentor-usuario")) {
      router.replace("/login");
      return;
    }
    //eslint-disable-next-line react-hooks/set-state-in-effect
    setListo(true);
  }, [router]);

  function iniciarAnalisis() {
    setAnalizando(true);
    //pequeña espera para simular que la IA está pensando
    setTimeout(() => {
      setSugerencias(analizar(cv).map((s, i) => ({ ...s, id: i, estado: "pendiente" })));
      setAnalizando(false);
      setAnalizado(true);
    }, 1200);
  }

  function decidir(id: number, estado: "aceptada" | "descartada") {
    setSugerencias((lista) => lista.map((s) => (s.id === id ? { ...s, estado } : s)));
  }

  if (!listo) return null;

  const total = Object.keys(nombres).length * 2;
  const puntaje = analizado ? Math.max(0, Math.round(((total - sugerencias.length) / total) * 100)) : 0;
  const aceptadas = sugerencias.filter((s) => s.estado === "aceptada").length;

  return (
    <>
      <header className="border-b border-slate-200 dark:border-slate-800">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/panel" className="text-lg font-semibold tracking-tight">
            PractiMentor
          </Link>
          <Link
            href="/panel"
            className="text-sm text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400"
          >
            ← Volver al panel
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
        <p className="mb-2 text-sm font-medium uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
          Agente
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">Mejora de CV</h1>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
          Escribe o pega cada sección de tu CV. El agente propone cambios y tú
          decides cuáles aplicar. Nunca agrega datos que no hayas escrito.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {/* Columna izquierda: el CV */}
          <div className="space-y-5">
            {(Object.keys(nombres) as Seccion[]).map((sec) => (
              <div key={sec}>
                <label htmlFor={sec} className="block text-sm font-medium">
                  {nombres[sec]}
                </label>
                <textarea
                  id={sec}
                  rows={3}
                  value={cv[sec]}
                  onChange={(e) => setCv({ ...cv, [sec]: e.target.value })}
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 dark:border-slate-700"
                />
              </div>
            ))}
            <button
              onClick={iniciarAnalisis}
              disabled={analizando}
              className="w-full rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {analizando ? "Analizando tu CV..." : "Analizar con IA"}
            </button>
          </div>

          {/* Columna derecha: resultados */}
          <div>
            {!analizado ? (
              <div className="flex h-full min-h-60 items-center justify-center rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700">
                Aquí aparecerán las sugerencias del agente.
              </div>
            ) : (
              <>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex items-end justify-between">
                    <span className="text-sm font-medium">Puntaje de tu CV</span>
                    <span className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400">
                      {puntaje}/100
                    </span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                    <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${puntaje}%` }} />
                  </div>
                  <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                    {sugerencias.length === 0
                      ? "¡Excelente! No hay sugerencias pendientes."
                      : `${sugerencias.length} sugerencias · ${aceptadas} aceptadas`}
                  </p>
                </div>

                <ul className="mt-6 space-y-4">
                  {sugerencias.map((s) => (
                    <li
                      key={s.id}
                      className={`rounded-xl border p-5 ${
                        s.estado === "aceptada"
                          ? "border-indigo-600 dark:border-indigo-400"
                          : "border-slate-200 dark:border-slate-800"
                      } ${s.estado === "descartada" ? "opacity-50" : ""}`}
                    >
                      <p className="text-xs font-medium uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                        {nombres[s.seccion]}
                      </p>
                      <p className="mt-2 text-sm">{s.texto}</p>
                      {s.estado === "pendiente" ? (
                        <div className="mt-4 flex gap-3">
                          <button
                            onClick={() => decidir(s.id, "aceptada")}
                            className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white hover:bg-indigo-700"
                          >
                            Aceptar
                          </button>
                          <button
                            onClick={() => decidir(s.id, "descartada")}
                            className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
                          >
                            Descartar
                          </button>
                        </div>
                      ) : (
                        <p className="mt-4 text-xs font-medium text-slate-500">
                          {s.estado === "aceptada" ? "✓ Aceptada: edita la sección a la izquierda" : "Descartada"}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </main>
    </>
  );
}