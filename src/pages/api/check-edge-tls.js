import dns from "node:dns/promises";
import net from "node:net";
import tls from "node:tls";

function isPrivateIp(ip) {
  if (!ip) return true;
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 100 && b >= 64 && b <= 127) return true;
    if (a >= 224) return true;
    return false;
  }
  if (net.isIPv6(ip)) {
    const lower = ip.toLowerCase();
    if (lower === "::1" || lower === "::") return true;
    if (lower.startsWith("fc") || lower.startsWith("fd") || lower.startsWith("fe80")) return true;
    if (lower.startsWith("::ffff:")) return isPrivateIp(lower.replace("::ffff:", ""));
    return false;
  }
  return true;
}

function formatCertAlgorithm(cert) {
  if (!cert || Object.keys(cert).length === 0) return "Unavailable";
  if (cert.asn1Curve) return `ECDSA (${cert.asn1Curve})`;
  if (cert.bits) return `RSA (${cert.bits}-bit)`;
  return "Public-key certificate";
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed." });
  }

  const raw = String(req.query.domain || "").trim().toLowerCase();
  const domain = raw.replace(/^https?:\/\//, "").split("/")[0].split(":")[0];

  if (!domain || domain.length > 253 || !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(domain) || domain.includes("..")) {
    return res.status(400).json({ error: "Please provide a valid public domain name." });
  }

  let addresses = [];
  try {
    addresses = await dns.lookup(domain, { all: true });
  } catch {
    return res.status(400).json({ error: `Could not resolve DNS for ${domain}.` });
  }

  if (!addresses.length || addresses.some((a) => isPrivateIp(a.address))) {
    return res.status(400).json({ error: "Only publicly routable domains are allowed." });
  }

  const targetIp = addresses[0].address;

  try {
    const info = await new Promise((resolve, reject) => {
      const socket = tls.connect(
        {
          host: targetIp,
          port: 443,
          servername: domain,
          rejectUnauthorized: false,
          timeout: 5000,
        },
        () => {
          const tlsVersion = socket.getProtocol() || "Unknown";
          const eph = socket.getEphemeralKeyInfo() || {};
          const cert = socket.getPeerCertificate(false);
          const cipher = socket.getCipher() || {};
          const keyExchangeGroup = eph.name || eph.type || null;
          const hybridPqc = /mlkem|kyber/i.test(String(keyExchangeGroup || ""));
          const certAlgorithm = formatCertAlgorithm(cert);

          socket.end();
          resolve({
            domain,
            tlsVersion,
            cipher: cipher.name || null,
            keyExchangeGroup,
            hybridPqc,
            certAlgorithm,
          });
        }
      );

      socket.on("timeout", () => {
        socket.destroy(new Error("Connection timed out while checking port 443."));
      });
      socket.on("error", (err) => reject(err));
    });

    let explanation = "";
    if (info.hybridPqc) {
      explanation = `${info.domain} negotiated ${info.tlsVersion} with hybrid post-quantum key exchange (${info.keyExchangeGroup}). Your leaf certificate still uses ${info.certAlgorithm}, and internal APIs, signing keys, and vendors still need a CBOM review.`;
    } else if (info.tlsVersion === "TLSv1.3") {
      explanation = `${info.domain} negotiated TLS 1.3 (${info.keyExchangeGroup || "classical group"}) with ${info.certAlgorithm}. Note that Node.js runtime OpenSSL versions older than 3.5 may not advertise hybrid groups like X25519MLKEM768, so confirm edge hybrid support directly against your CDN/load balancer configuration.`;
    } else {
      explanation = `${info.domain} negotiated ${info.tlsVersion} with ${info.certAlgorithm}. Upgrading to TLS 1.3 is required before enabling standard hybrid post-quantum key exchange.`;
    }

    return res.status(200).json({ ...info, explanation });
  } catch (err) {
    return res.status(502).json({
      error: `TLS check failed for ${domain}: ${err?.message || "unable to connect on port 443."}`,
    });
  }
}
