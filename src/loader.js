// HaCasa Nova CB loader (fork). Copied by `npm run build` to dist/hacasa-nova-loader.js and attached to every release.
// Point configuration.yaml (panel_custom module_url and frontend extra_module_url) at this file instead of the bundle:
// Home Assistant serves /hacsfiles with a 31-day browser cache, so after an update a browser would keep the old bundle.
// This file never changes, so caching it is harmless. It asks for the bundle's fingerprint (ETag, changes with every
// install) without the cache, then loads the bundle with that fingerprint in its URL: an update is picked up on the
// next reload, while an unchanged bundle still comes from the cache. Plain JS on purpose: not bundled by esbuild.
const bundle = new URL("hacasa-nova.js", import.meta.url);
try {
  const res = await fetch(bundle, { method: "HEAD", cache: "no-store" });
  const v = res.ok && (res.headers.get("etag") || res.headers.get("last-modified"));
  if (v) bundle.searchParams.set("v", v.replace(/\W/g, ""));
} catch {
  // offline or blocked: load the bundle as it is
}
await import(bundle.href);
