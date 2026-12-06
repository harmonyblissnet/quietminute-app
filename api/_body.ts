// Robust JSON body reader for the serverless functions. Vercel's Node runtime
// usually populates req.body for application/json, but not in every configuration
// — so we accept an already-parsed object, a string, a Buffer, or fall back to
// reading the raw request stream. It never throws: returns {} on anything it
// can't parse. (This is why "it worked locally but not on the deployment" happens
// — locally the endpoint was mocked; on Vercel req.body may be unparsed.)
export async function readJsonBody(req: any): Promise<Record<string, unknown>> {
  const b = req?.body;

  // Already parsed into an object (and not a stream/Buffer).
  if (b && typeof b === "object" && typeof b.pipe !== "function" && !isBuffer(b)) {
    return b as Record<string, unknown>;
  }
  if (typeof b === "string") {
    try { return b ? (JSON.parse(b) as Record<string, unknown>) : {}; } catch { return {}; }
  }
  if (isBuffer(b)) {
    try {
      const s = (b as Buffer).toString("utf8");
      return s ? (JSON.parse(s) as Record<string, unknown>) : {};
    } catch { return {}; }
  }

  // Fall back to reading the raw request stream.
  try {
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : (chunk as Buffer));
    }
    if (chunks.length === 0) return {};
    const raw = Buffer.concat(chunks).toString("utf8");
    return raw ? (JSON.parse(raw) as Record<string, unknown>) : {};
  } catch {
    return {};
  }
}

function isBuffer(x: unknown): boolean {
  return typeof Buffer !== "undefined" && typeof Buffer.isBuffer === "function" && Buffer.isBuffer(x);
}
