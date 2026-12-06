// Robust JSON body reader for the serverless functions. Plain-JS .mjs on purpose:
// the project is "type": "module", so functions run as ESM, and ESM resolves only
// explicit, real file paths. A .mjs helper imported as "./_body.mjs" resolves the
// same way in Node, in the tests, and on Vercel — unlike a .ts helper, whose
// specifier must be ".ts" for Node but ".js" for Vercel's compiled output.
//
// Vercel's Node runtime usually populates req.body for application/json, but not
// in every configuration — so we accept an already-parsed object, a string, a
// Buffer, or fall back to reading the raw request stream. Never throws: returns {}.
export async function readJsonBody(req) {
  const b = req?.body;

  if (b && typeof b === "object" && typeof b.pipe !== "function" && !isBuffer(b)) {
    return b;
  }
  if (typeof b === "string") {
    try { return b ? JSON.parse(b) : {}; } catch { return {}; }
  }
  if (isBuffer(b)) {
    try { const s = b.toString("utf8"); return s ? JSON.parse(s) : {}; } catch { return {}; }
  }

  try {
    const chunks = [];
    for await (const chunk of req) {
      chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
    }
    if (chunks.length === 0) return {};
    const raw = Buffer.concat(chunks).toString("utf8");
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function isBuffer(x) {
  return typeof Buffer !== "undefined" && typeof Buffer.isBuffer === "function" && Buffer.isBuffer(x);
}
