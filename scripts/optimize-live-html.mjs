import { minify } from "terser";

// This function is serialized into the head. No app settings or tokens are embedded.
function preloadSettings() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  window.__castleStartupSettings = fetch("./runtime-config.json", {
    cache: "no-store",
    headers: { Accept: "application/json" },
    signal: controller.signal,
  }).then(response => response.ok ? response.json() : null)
    .catch(() => null)
    .finally(() => clearTimeout(timer));
}

export async function optimizeLiveHtml(source) {
  const block = /<script>([\s\S]*?)<\/script>/gu;
  const matches = [...source.matchAll(block)];
  const flag = "const LIVE_BUILD = false;";
  if (matches.length !== 1 || !matches[0][1].includes(flag)) {
    throw new Error("Expected one inline application script with the live build flag.");
  }
  const { code } = await minify(matches[0][1].replace(flag, "const LIVE_BUILD = true;"), {
    ecma: 2022,
    compress: { passes: 2, unused: true, dead_code: true },
    mangle: true,
    format: { inline_script: true },
  });
  if (!code || code.includes("__CASTLE_TEST__") || /<\/script/i.test(code)) {
    throw new Error("Invalid live application script.");
  }
  return source
    .replace(block, () => "<script>" + code + "</script>")
    .replace("<style>", () => "<script>(" + preloadSettings.toString() + ")();</script>\n  <style>");
}
