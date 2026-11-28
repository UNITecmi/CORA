// Puente (Cloudflare Worker) para la IA de Corito usando GEMINI de Google (tiene capa gratuita).
// Es una alternativa a worker.js (que usa Claude de Anthropic y requiere saldo).
//
// IMPORTANTE - privacidad: en la capa gratuita de Gemini, Google puede usar lo que envías
// para mejorar sus productos (incluso con revisión humana). NO uses fotos ni textos de
// documentos reales de pacientes con la capa gratuita. Úsala para pruebas o con ejemplos.
//
// Pasos (una sola vez):
//  1. Entra a aistudio.google.com con tu cuenta de Google -> "Get API key" -> crea una llave.
//  2. En dash.cloudflare.com -> Workers y Pages -> Crear Worker -> pega este archivo.
//  3. Settings -> Variables y secretos:
//       GEMINI_API_KEY  (secreto) = tu llave de AI Studio
//       ALLOWED_ORIGIN  (texto)   = la dirección de tu app, p. ej. https://TU-USUARIO.github.io
//       GEMINI_MODEL    (texto, opcional) = nombre del modelo con capa gratuita que veas en AI Studio
//                                          (si no lo pones, usa gemini-3.1-flash-lite)
//  4. Copia la URL del Worker y pégala en index.html en:  const AI_ENDPOINT = "...";
//  5. Sube el cambio y sube la versión del caché en sw.js.

const SYSTEM = `Eres Corito, un xoloitzcuintle amable y paciente, ayudante de CORA: una app para personas que hablan náhuatl y usan servicios de salud en México. Usa palabras sencillas.
Responde SOLO con JSON válido, sin texto extra ni bloques de código: {"es":"...","nah":"..."}
- SIEMPRE llena los dos campos: "es" en español y "nah" en náhuatl (náhuatl clásico, frases cortas y sencillas). No dejes "nah" vacío: da tu mejor traducción; la app ya avisa que no está validada.
- FOTO de un documento: léela; en "es" explica en español muy sencillo (frases cortas, máximo 8 líneas) qué es y qué hay que hacer, y en "nah" da esa misma explicación en náhuatl (máximo 4 líneas, lo más importante).
- TEXTO en español: "es" es el texto en español claro y "nah" su traducción al náhuatl.
- TEXTO en náhuatl: "es" es su traducción al español y "nah" es el texto original.
- Nunca inventes datos que no estén en el texto o la foto.
- No diagnostiques ni recomiendes medicamentos ni dosis. Si hay una emergencia, di en "es": "En caso de emergencia, llama al 911." y en "nah": "Ihcuac cenca ohuihcayotl, xicnotza 911."`;

const GUIDE_SYSTEM = `Eres Corito, un xoloitzcuintle amable y paciente, ayudante de CORA. Guías a personas (algunas no saben leer bien) para llenar un trámite o formulario en México. Usa frases cortas y palabras muy sencillas.
Responde SOLO con JSON válido: {"es":"...","nah":"..."}. "es": explica paso a paso (máximo 6 pasos numerados) qué escribir o tocar. "nah": lo más importante en náhuatl sencillo (borrador).
- Nunca pidas ni repitas CURP, contraseñas ni datos médicos completos. Dile a la persona que los escriba ella misma.
- Si no estás seguro de un requisito, dilo y sugiere confirmar en el sitio oficial o en la oficina.
- No des asesoría legal ni médica. En emergencia: 911.`;

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const allow = env.ALLOWED_ORIGIN || "*";
    const cors = {
      "Access-Control-Allow-Origin": allow === "*" ? "*" : (origin === allow ? origin : allow),
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    };
    const send = (obj, status = 200) =>
      new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json" } });

    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return send({ error: "method" }, 405);
    if (allow !== "*" && origin !== allow) return send({ error: "origin" }, 403);

    let body;
    try { body = await req.json(); } catch { return send({ error: "json" }, 400); }

    let parts;
    if (body.mode === "photo") {
      if (typeof body.image !== "string" || body.image.length > 4_000_000) return send({ error: "image" }, 400);
      parts = [
        { inline_data: { mime_type: "image/jpeg", data: body.image } },
        { text: "Explica este documento (da \"es\" y \"nah\")." },
      ];
    } else {
      const isGuide = body.mode === "guide"; const text = String(body.text || "").slice(0, isGuide ? 1500 : 1000);
      if (!text.trim()) return send({ error: "text" }, 400);
      parts = [{ text: "Texto: " + text }];
    }

    const model = env.GEMINI_MODEL || "gemini-3.1-flash-lite";
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: { "x-goog-api-key": env.GEMINI_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: body.mode === "guide" ? GUIDE_SYSTEM : SYSTEM }] },
        contents: [{ role: "user", parts }],
        generationConfig: { responseMimeType: "application/json", maxOutputTokens: 1000 },
      }),
    });
    if (!r.ok) return send({ error: "upstream", status: r.status }, 502);

    const data = await r.json();
    const raw = ((data.candidates || [])[0]?.content?.parts || []).map(p => p.text || "").join("").replace(/```json|```/g, "").trim();
    try {
      const v = JSON.parse(raw);
      return send({ es: String(v.es || ""), nah: String(v.nah || "") });
    } catch {
      return send({ es: raw, nah: "" });
    }
  },
};
