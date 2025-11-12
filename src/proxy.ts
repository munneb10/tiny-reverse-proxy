import http from "http";
import { CONFIG } from "./config";

export function createProxyServer() {
  const server = http.createServer((req, res) => {
    const start = Date.now();

    const options = {
      hostname: "localhost",
      port: 5000,
      path: req.url,
      method: req.method,
      headers: {
        ...req.headers,
        "x-proxy-by": "TinyReverseProxy",
      },
    };

    const proxyReq = http.request(options, (proxyRes) => {
      res.writeHead(proxyRes.statusCode || 500, proxyRes.headers);
      proxyRes.pipe(res, { end: true });
      console.log(`[${req.method}] ${req.url} → ${proxyRes.statusCode} (${Date.now() - start}ms)`);
    });
    
    req.pipe(proxyReq, { end: true });

    proxyReq.on("error", (err) => {
      console.error("Proxy Error:", err.message);
      res.writeHead(502);
      res.end("Bad Gateway");
    });
  });

  return server;
}
