# 🌀 Tiny Reverse Proxy

*A minimal Node.js + TypeScript reverse proxy built to understand how data really travels through layers.*

---

### 🌍 Why I built this

One evening I realized that most of us use proxies every day (CDNs, load balancers, API gateways)
but very few of us have actually **built one from scratch**.

So I decided to strip it down to the bare bones and write my own no Express, no frameworks, just the Node.js `http` module and a little curiosity.

That’s how **Tiny Reverse Proxy** was born.

---

### ⚙️ How it works

You have **two servers** running:

1. A dummy backend on **port 5000**
2. A reverse proxy on **port 8080**

When you visit:

```
http://localhost:8080/hello
```

the request actually travels like this:

```
Client → Proxy (8080) → Backend (5000) → Proxy → Client
```

The proxy logs the trip, adds a small custom header, and sends the backend’s response right back to you all streamed in real-time.

---

### 🚀 Getting started

```bash
git clone https://github.com/munneb10/tiny-reverse-proxy.git
cd tiny-reverse-proxy
npm install
npm run dev
```

Now open your browser:

```
http://localhost:8080/hello
```

You’ll see:

```
Hello from backend! You requested /hello
```

And your terminal logs something like:

```
[GET] /hello → 200 (3ms)
```

---


### 🔍 Peek inside the flow

* `req.pipe(proxyReq)` → streams client request to backend
* `proxyRes.pipe(res)` → streams backend response back to client
* everything in between is pure Node.js streams no magic

---

### 🧩 What to try next

If you want to play more:

* Add **path-based routing** (e.g. `/api → backend1`, `/files → backend2`)
* Add **rate-limiting** or **logging middleware**
* Cache static responses
* Or make it load-balance across multiple backends

---

### ✨ Closing thought

Every time I see the line:

```
proxyRes.pipe(res)
```

I can almost imagine data whispering,

> “no need to wait, just keep flowing.”

It’s such a tiny project but it captures one of the most beautiful things about distributed systems:
**data always finds a way.**
