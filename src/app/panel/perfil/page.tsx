"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

type Area = "Frontend" | "Backend" | "Datos" | "QA";

//habilidades que suelen pedir las ofertas junior de cada área
const requisitos: Record<Area, string[]> = {
  Frontend: ["HTML", "CSS", "JavaScript", "React", "Git"],
  Backend: ["Java", "C#", "SQL", "APIs REST", "Git"],
  Datos: ["SQL", "Python", "Excel", "Power BI", "Estadística"],
  QA: ["Pruebas manuales", "Selenium", "SQL", "Git", "Jira"],
};

const todasLasHabilidades = Array.from(new Set(Object.values(requisitos).flat()));

export default function DiagnosticoPerfil() {
  const router = useRouter();
  const [listo, setListo] = useState(false);
  const [ciclo, setCiclo] = useState("");
  const [area, setArea] = useState<Area>("Frontend");
  const [habilidades, setHabilidades] = useState<string[]>([]);
  const [ingles, setIngles] = useState("");
  const [github, setGithub] = useState("");
  const [proyectos, setProyectos] = useState("");
  const [resultado, setResultado] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("practimentor-usuario")) {
      router.replace("/login");
      return;
    }
    //eslint-disable-next-line react-hooks/set-state-in-effect
    setListo(true);
  }, [router]);

  function alternar(h: string) {
    setHabilidades((lista) => (lista.includes(h) ? lista.filter((x) => x !== h) : [...lista, h]));
    setResultado(false);
  }

  if (!listo) return null;

  //cálculos del diagnóstico
  const pedidas = requisitos[area];
  const fortalezas = pedidas.filter((h) => habilidades.includes(h));
  const brechas = pedidas.filter((h) => !habilidades.includes(h));
  const faltantes = [
    !ciclo && "Tu ciclo actual",
    !ingles && "Tu nivel de inglés",
    !github && "Tu enlace de GitHub",
    !proyectos && "Cuántos proyectos has hecho",
  ].filter(Boolean) as string[];
  const afinidad = Math.round((fortalezas.length / pedidas.length) * 100);
  const completitud = Math.round(((4 - faltantes.length) / 4) * 100);

  const campo =
    "mt-2 w-full rounded-lg border border-slate-300 bg-transparent px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 dark:border-slate-700 dark:bg-slate-950";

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

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-12">
        <p className="mb-2 text-sm font-medium uppercase tracking-wide text-indigo-600 dark:text-indigo-400">Agente</p>
        <h1 className="text-3xl font-semibold tracking-tight">Diagnóstico de perfil</h1>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
          Completa tus datos y el agente compara tu perfil con lo que piden las
          ofertas junior del área que te interesa.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {/* Formulario */}
          <div className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="ciclo" className="block text-sm font-medium">Ciclo actual</label>
                <select id="ciclo" value={ciclo} onChange={(e) => { setCiclo(e.target.value); setResultado(false); }} className={campo}>
                  <option value="">Elige...</option>
                  {[5, 6, 7, 8, 9, 10].map((c) => <option key={c} value={c}>{c}.° ciclo</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="area" className="block text-sm font-medium">Área que te interesa</label>
                <select id="area" value={area} onChange={(e) => { setArea(e.target.value as Area); setResultado(false); }} className={campo}>
                  {(Object.keys(requisitos) as Area[]).map((a) => <option key={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="ingles" className="block text-sm font-medium">Nivel de inglés</label>
                <select id="ingles" value={ingles} onChange={(e) => { setIngles(e.target.value); setResultado(false); }} className={campo}>
                  <option value="">Elige...</option>
                  <option>Básico</option>
                  <option>Intermedio</option>
                  <option>Avanzado</option>
                </select>
              </div>
              <div>
                <label htmlFor="proyectos" className="block text-sm font-medium">Proyectos realizados</label>
                <input id="proyectos" type="number" min={0} value={proyectos} onChange={(e) => { setProyectos(e.target.value); setResultado(false); }} className={campo} />
              </div>
            </div>

            <div>
              <label htmlFor="github" className="block text-sm font-medium">Enlace de GitHub</label>
              <input id="github" value={github} onChange={(e) => { setGithub(e.target.value); setResultado(false); }} placeholder="https://github.com/tu-usuario" className={campo} />
            </div>

            <fieldset>
              <legend className="text-sm font-medium">Habilidades que ya tienes</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {todasLasHabilidades.map((h) => {
                  const activa = habilidades.includes(h);
                  return (
                    <button
                      key={h}
                      type="button"
                      onClick={() => alternar(h)}
                      aria-pressed={activa}
                      className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                        activa
                          ? "bg-indigo-600 text-white"
                          : "border border-slate-300 hover:border-indigo-600 dark:border-slate-700"
                      }`}
                    >
                      {h}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <button onClick={() => setResultado(true)} className="w-full rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-700">
              Generar diagnóstico
            </button>
          </div>

          {/* Resultado */}
          <div>
            {!resultado ? (
              <div className="flex h-full min-h-60 items-center justify-center rounded-xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700">
                Aquí aparecerá tu diagnóstico.
              </div>
            ) : (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { titulo: `Afinidad con ${area}`, valor: afinidad },
                    { titulo: "Perfil completo", valor: completitud },
                  ].map((m) => (
                    <div key={m.titulo} className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                      <p className="text-xs font-medium text-slate-600 dark:text-slate-300">{m.titulo}</p>
                      <p className="mt-1 text-3xl font-semibold text-indigo-600 dark:text-indigo-400">{m.valor}%</p>
                      <div className="mt-3 h-2 rounded-full bg-slate-200 dark:bg-slate-800">
                        <div className="h-2 rounded-full bg-indigo-600" style={{ width: `${m.valor}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
                  <h2 className="font-semibold">💪 Fortalezas</h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {fortalezas.length ? fortalezas.join(", ") : "Aún no marcas habilidades que pida esta área."}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
                  <h2 className="font-semibold">🎯 Brechas por cubrir</h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {brechas.length ? `Para ${area} te falta: ${brechas.join(", ")}.` : "¡Cubres todo lo que pide esta área!"}
                  </p>
                </div>

                {faltantes.length > 0 && (
                  <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800">
                    <h2 className="font-semibold">📝 Datos que aún no registras</h2>
                    <ul className="mt-2 list-inside list-disc text-sm text-slate-600 dark:text-slate-300">
                      {faltantes.map((f) => <li key={f}>{f}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  );
}