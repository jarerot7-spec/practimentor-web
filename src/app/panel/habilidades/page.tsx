"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Opcion = { texto: string; puntos: number; retro: string };
type Escenario = { tema: string; situacion: string; opciones: Opcion[] };

//escenarios de rol: cada opción vale de 0 a 2 puntos
const escenarios: Escenario[] = [
  {
    tema: "Comunicación",
    situacion: "Tu jefe te pide un informe para mañana, pero no entiendes bien qué datos debe incluir.",
    opciones: [
      { texto: "Lo hago como yo creo y lo entrego a tiempo.", puntos: 0, retro: "Arriesgado: podrías entregar algo que no sirve y perder tiempo de los dos." },
      { texto: "Le pregunto qué datos necesita y para qué usará el informe.", puntos: 2, retro: "¡Bien! Preguntar a tiempo muestra iniciativa y evita rehacer el trabajo." },
      { texto: "Le pido a un compañero que me diga qué poner.", puntos: 1, retro: "Puede ayudar, pero lo mejor es aclararlo con quien pidió el informe." },
    ],
  },
  {
    tema: "Negociación",
    situacion: "Te ofrecen la práctica, pero el horario choca con 2 de tus clases.",
    opciones: [
      { texto: "Acepto y luego veo cómo falto a clases.", puntos: 0, retro: "Aceptar algo que no puedes cumplir genera problemas en ambos lados." },
      { texto: "Rechazo la oferta.", puntos: 1, retro: "Es honesto, pero pierdes la oportunidad sin intentar un acuerdo." },
      { texto: "Explico mi horario y propongo compensar esas horas otro día.", puntos: 2, retro: "¡Excelente! Buscas una solución donde ambos ganan." },
    ],
  },
  {
    tema: "Manejo de conflictos",
    situacion: "En tu equipo de proyecto, un compañero no entrega su parte y la fecha está cerca.",
    opciones: [
      { texto: "Hablo con él en privado para saber qué pasa y cómo ayudarlo.", puntos: 2, retro: "¡Muy bien! Entender la causa primero suele resolver el problema." },
      { texto: "Hago su parte yo para no arriesgar la nota.", puntos: 1, retro: "Salvas la entrega, pero el problema se repetirá y te sobrecargas." },
      { texto: "Lo reporto al profesor de inmediato.", puntos: 0, retro: "Escalar sin hablar antes con él puede dañar la confianza del equipo." },
    ],
  },
];

export default function HabilidadesBlandas() {
  const router = useRouter();
  const [listo, setListo] = useState(false);
  const [indice, setIndice] = useState(0);
  const [elegida, setElegida] = useState<number | null>(null);
  const [puntos, setPuntos] = useState(0);

  useEffect(() => {
    if (!localStorage.getItem("practimentor-usuario")) {
      router.replace("/login");
      return;
    }
    //eslint-disable-next-line react-hooks/set-state-in-effect
    setListo(true);
  }, [router]);

  function elegir(i: number) {
    if (elegida !== null) return;
    setElegida(i);
    setPuntos(puntos + escenarios[indice].opciones[i].puntos);
  }

  function siguiente() {
    setIndice(indice + 1);
    setElegida(null);
  }

  function reiniciar() {
    setIndice(0);
    setElegida(null);
    setPuntos(0);
  }

  if (!listo) return null;

  const terminado = indice >= escenarios.length;
  const porcentaje = Math.round((puntos / (escenarios.length * 2)) * 100);
  const actual = escenarios[indice];

  return (
    <>
      <header className="border-b border-slate-200 dark:border-slate-800">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <Link href="/panel" className="text-lg font-semibold tracking-tight">PractiMentor</Link>
          <Link href="/panel" className="text-sm text-slate-600 transition-colors hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400">
            ← Volver al panel
          </Link>
        </nav>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-12">
        <p className="mb-2 text-sm font-medium uppercase tracking-wide text-indigo-600 dark:text-indigo-400">Agente</p>
        <h1 className="text-3xl font-semibold tracking-tight">Habilidades blandas</h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          Elige cómo actuarías en cada situación. Recibirás retroalimentación al instante.
        </p>

        {terminado ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">Resultado final</p>
            <p className="mt-2 text-5xl font-semibold text-indigo-600 dark:text-indigo-400">{porcentaje}%</p>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              {porcentaje >= 75 ? "¡Gran manejo de situaciones laborales!" : "Revisa la retroalimentación y vuelve a intentarlo."}
            </p>
            <button onClick={reiniciar} className="mt-6 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-700">
              Intentar de nuevo
            </button>
          </div>
        ) : (
          <div className="mt-10">
            <div className="flex items-center justify-between text-sm">
              <span className="font-medium">Escenario {indice + 1} de {escenarios.length}</span>
              <span className="rounded-full border border-slate-300 px-3 py-1 text-xs dark:border-slate-700">{actual.tema}</span>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="text-lg font-medium">{actual.situacion}</p>
            </div>

            <ul className="mt-6 space-y-3">
              {actual.opciones.map((o, i) => {
                const esElegida = elegida === i;
                const esMejor = o.puntos === 2;
                const borde =
                  elegida === null
                    ? "border-slate-200 hover:border-indigo-600 dark:border-slate-800 dark:hover:border-indigo-400"
                    : esMejor
                      ? "border-indigo-600 dark:border-indigo-400"
                      : esElegida
                        ? "border-red-500"
                        : "border-slate-200 opacity-50 dark:border-slate-800";
                return (
                  <li key={o.texto}>
                    <button
                      onClick={() => elegir(i)}
                      disabled={elegida !== null}
                      className={`w-full rounded-xl border p-4 text-left text-sm transition ${borde}`}
                    >
                      {o.texto}
                      {elegida !== null && (esElegida || esMejor) && (
                        <span className="mt-2 block text-slate-600 dark:text-slate-300">
                          {esMejor ? "✓ " : "✗ "}
                          {o.retro}
                        </span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>

            {elegida !== null && (
              <button onClick={siguiente} className="mt-6 w-full rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-700">
                {indice + 1 < escenarios.length ? "Siguiente escenario →" : "Ver resultado final"}
              </button>
            )}
          </div>
        )}
      </main>
    </>
  );
}