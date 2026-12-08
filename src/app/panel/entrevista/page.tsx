"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Criterio = { nombre: string; ok: boolean; consejo: string };

const preguntas = [
  "Cuéntame sobre ti y por qué te interesa esta práctica.",
  "Háblame de un proyecto del que te sientas orgulloso.",
  "Cuéntame de una vez que tuviste un problema en un trabajo en equipo. ¿Qué hiciste?",
  "¿Cuál es tu mayor fortaleza y cómo la has demostrado?",
  "¿Dónde te ves en 2 años?",
];

//simula al entrevistador con reglas simples (luego lo hará practimentor-ai)
function evaluar(respuesta: string): Criterio[] {
  const t = respuesta.toLowerCase();
  const palabras = respuesta.trim().split(/\s+/).filter(Boolean).length;

  return [
    {
      nombre: "Extensión adecuada",
      ok: palabras >= 40 && palabras <= 200,
      consejo:
        palabras < 40
          ? "Tu respuesta es muy corta. Apunta a entre 40 y 200 palabras (1 o 2 minutos hablando)."
          : "Tu respuesta es muy larga. Resume en lo más importante.",
    },
    {
      nombre: "Ejemplo concreto",
      ok: /proyecto|curso|equipo|por ejemplo|cuando/.test(t),
      consejo: "Respalda lo que dices con un ejemplo real: un proyecto, un curso o una situación.",
    },
    {
      nombre: "Acción propia",
      ok: /(yo |hice|desarrollé|propuse|organicé|lideré|implementé|diseñé|resolví)/.test(t),
      consejo: "Explica qué hiciste tú, no solo el equipo. Usa verbos como \"propuse\", \"desarrollé\" o \"resolví\".",
    },
    {
      nombre: "Resultado",
      ok: /(logr|result|conseguí|aprend|mejor|\d)/.test(t),
      consejo: "Cierra con el resultado: qué se logró, qué aprendiste o un dato medible.",
    },
  ];
}

export default function SimulacionEntrevista() {
  const router = useRouter();
  const [listo, setListo] = useState(false);
  const [indice, setIndice] = useState(0);
  const [respuesta, setRespuesta] = useState("");
  const [evaluacion, setEvaluacion] = useState<Criterio[] | null>(null);
  const [puntajes, setPuntajes] = useState<number[]>([]);
  const [pensando, setPensando] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("practimentor-usuario")) {
      router.replace("/login");
      return;
    }
    //eslint-disable-next-line react-hooks/set-state-in-effect
    setListo(true);
  }, [router]);

  function enviar() {
    setPensando(true);
    setTimeout(() => {
      const resultado = evaluar(respuesta);
      setEvaluacion(resultado);
      setPuntajes([...puntajes, resultado.filter((c) => c.ok).length]);
      setPensando(false);
    }, 1000);
  }

  function siguiente() {
    setIndice(indice + 1);
    setRespuesta("");
    setEvaluacion(null);
  }

  function reiniciar() {
    setIndice(0);
    setRespuesta("");
    setEvaluacion(null);
    setPuntajes([]);
  }

  if (!listo) return null;

  const terminado = indice >= preguntas.length;
  const promedio = puntajes.length
    ? Math.round((puntajes.reduce((a, b) => a + b, 0) / (puntajes.length * 4)) * 100)
    : 0;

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

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        <p className="mb-2 text-sm font-medium uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
          Agente
        </p>
        <h1 className="text-3xl font-semibold tracking-tight">Simulación de entrevista</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Responde como si estuvieras en una entrevista real. Recibirás
          retroalimentación por criterio después de cada respuesta.
        </p>

        {terminado ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Resultado final</p>
            <p className="mt-2 text-5xl font-semibold text-indigo-600 dark:text-indigo-400">{promedio}%</p>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              {promedio >= 75
                ? "¡Muy bien! Estás listo para una entrevista real."
                : "Buen intento. Revisa los consejos y vuelve a practicar."}
            </p>
            <button
              onClick={reiniciar}
              className="mt-6 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Practicar de nuevo
            </button>
          </div>
        ) : (
          <div className="mt-10">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">
                Pregunta {indice + 1} de {preguntas.length}
              </span>
              <span className="text-slate-500">{Math.round((indice / preguntas.length) * 100)}%</span>
            </div>
            <div className="mt-2 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
              <div
                className="h-2 rounded-full bg-indigo-600 transition-all"
                style={{ width: `${(indice / preguntas.length) * 100}%` }}
              />
            </div>

            <div className="mt-8 rounded-xl border border-slate-200 p-6 dark:border-slate-800">
              <p className="text-xs font-medium uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
                Entrevistador
              </p>
              <p className="mt-2 text-lg font-medium">{preguntas[indice]}</p>
            </div>

            <textarea
              rows={6}
              value={respuesta}
              onChange={(e) => setRespuesta(e.target.value)}
              disabled={evaluacion !== null}
              placeholder="Escribe tu respuesta aquí..."
              className="mt-6 w-full rounded-lg border border-slate-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 disabled:opacity-60 dark:border-slate-700"
            />

            {!evaluacion ? (
              <button
                onClick={enviar}
                disabled={pensando || respuesta.trim().length === 0}
                className="mt-4 w-full rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {pensando ? "El entrevistador está evaluando..." : "Enviar respuesta"}
              </button>
            ) : (
              <>
                <ul className="mt-6 space-y-3">
                  {evaluacion.map((c) => (
                    <li
                      key={c.nombre}
                      className="flex gap-3 rounded-lg border border-slate-200 p-4 dark:border-slate-800"
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                          c.ok ? "bg-indigo-600 text-white" : "border border-slate-300 text-slate-500 dark:border-slate-700"
                        }`}
                      >
                        {c.ok ? "✓" : "!"}
                      </span>
                      <div>
                        <p className="text-sm font-medium">{c.nombre}</p>
                        {!c.ok && (
                          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{c.consejo}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={siguiente}
                  className="mt-6 w-full rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-700"
                >
                  {indice + 1 < preguntas.length ? "Siguiente pregunta →" : "Ver resultado final"}
                </button>
              </>
            )}
          </div>
        )}
      </main>
    </>
  );
}