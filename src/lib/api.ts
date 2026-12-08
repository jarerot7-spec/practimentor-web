//dirección de la API core. Se configura con la variable NEXT_PUBLIC_API_URL.
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5035";

//consulta /health de la API core y devuelve true si responde { status: "ok" }.
//recibe fetch como parámetro para poder probarla sin una API real.
export async function consultarSalud(
  url: string = API_URL,
  fetchFn: typeof fetch = fetch,
): Promise<boolean> {
  try {
    const respuesta = await fetchFn(`${url}/health`, { cache: "no-store" });
    if (!respuesta.ok) return false;
    const datos = await respuesta.json();
    return datos.status === "ok";
  } catch {
    return false;
  }
}
