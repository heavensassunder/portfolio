import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const root = path.dirname(fileURLToPath(import.meta.url));
const publicDirectory = path.join(root, "public");
const port = Number(process.env.PORT) || 3000;
// Arena previews require 0.0.0.0; local Windows runs can set HOST=127.0.0.1.
const host = process.env.HOST || "0.0.0.0";

app.disable("x-powered-by");
app.use(express.static(publicDirectory, {
  dotfiles: "deny",
  index: false,
  maxAge: process.env.NODE_ENV === "production" ? "1h" : 0,
}));

app.get("/healthz", (_request, response) => {
  response.json({ ok: true, product: "haven-preview" });
});

app.get("/", (_request, response) => {
  response.sendFile(path.join(publicDirectory, "index.html"));
});

app.listen(port, host, () => {
  console.log(`Haven preview listening on http://${host}:${port}`);
});
