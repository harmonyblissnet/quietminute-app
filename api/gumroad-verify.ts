// Vercel serverless function — verifies a Gumroad license key for the one-time
// purchase of The Daily Practice, using Gumroad's License API. The product id
// lives server-side; nothing secret reaches the browser.
//
// Set this in Vercel → Settings → Environment Variables (NOT prefixed VITE_):
//   GUMROAD_PRODUCT_ID — Gumroad → your product → Advanced → "Product ID".
//
// The buyer gets their license key from Gumroad on purchase; they paste it into
// the unlock screen, we verify it here, and the app then remembers the unlock on
// their device.

/* eslint-disable @typescript-eslint/no-explicit-any */
export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const productId = process.env.GUMROAD_PRODUCT_ID;
  if (!productId) {
    res.status(503).json({ ok: false, error: "Purchases are not configured yet." });
    return;
  }

  const licenseKey = String(req.body?.licenseKey ?? "").trim();
  if (!licenseKey) {
    res.status(400).json({ ok: false, error: "Please enter your license key." });
    return;
  }

  try {
    const r = await fetch("https://api.gumroad.com/v2/licenses/verify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Accept: "application/json",
      },
      body: new URLSearchParams({
        product_id: productId,
        license_key: licenseKey,
        // Don't inflate the activation count on every check.
        increment_uses_count: "false",
      }),
    });

    const data = (await r.json().catch(() => null)) as any;

    if (r.ok && data?.success === true && data?.purchase) {
      const p = data.purchase;
      // A refunded / disputed / chargebacked purchase no longer grants access.
      if (p.refunded === true || p.chargebacked === true || p.disputed === true) {
        res.status(401).json({ ok: false, error: "This purchase was refunded or disputed." });
        return;
      }
      res.status(200).json({ ok: true });
      return;
    }

    // Gumroad returns success:false (often HTTP 404) for an unknown key.
    res.status(401).json({ ok: false, error: "That license key wasn't found." });
  } catch (err) {
    console.error("gumroad-verify error:", err);
    res.status(502).json({ ok: false, error: "Couldn't reach Gumroad. Please try again." });
  }
}
