// Constant-time X-Shopify-Hmac-Sha256 webhook verification (must return 401 on mismatch)
import crypto from "node:crypto";

export function verifyShopifyHmac(rawBody, hmacHeader, clientSecret) {
  const digest = crypto
    .createHmac("sha256", clientSecret)
    .update(rawBody, "utf8")
    .digest("base64");
  const a = Buffer.from(digest, "utf8");
  const b = Buffer.from(hmacHeader || "", "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
