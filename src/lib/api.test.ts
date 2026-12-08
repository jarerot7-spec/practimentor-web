import { describe, expect, it, vi } from "vitest";
import { consultarSalud } from "./api";

//crea un fetch falso que responde lo que le indiquemos
function fetchFalso(ok: boolean, cuerpo: unknown) {
  return vi.fn().mockResolvedValue({ ok, json: async () => cuerpo }) as unknown as typeof fetch;
}

describe("consultarSalud", () => {
  it("devuelve true cuando la API responde status ok", async () => {
    expect(await consultarSalud("http://api", fetchFalso(true, { status: "ok" }))).toBe(true);
  });

  it("devuelve false cuando la API responde con error HTTP", async () => {
    expect(await consultarSalud("http://api", fetchFalso(false, {}))).toBe(false);
  });

  it("devuelve false cuando la API no está disponible", async () => {
    const fetchCaido = vi.fn().mockRejectedValue(new Error("sin conexión")) as unknown as typeof fetch;
    expect(await consultarSalud("http://api", fetchCaido)).toBe(false);
  });

  it("consulta la ruta /health", async () => {
    const f = fetchFalso(true, { status: "ok" });
    await consultarSalud("http://api", f);
    expect(f).toHaveBeenCalledWith("http://api/health", { cache: "no-store" });
  });
});
