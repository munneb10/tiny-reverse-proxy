import http from "http";
import { createProxyServer } from "./proxy";
import { CONFIG } from "./config";

// Dummy backend
http.createServer((req, res) => {
  res.end(`Hello from backend! You requested ${req.url}`);
}).listen(5000, () => console.log("Backend running on :5000"));

// Proxy
createProxyServer().listen(CONFIG.PORT, () =>
  console.log(`Proxy running on :${CONFIG.PORT}`)
);
