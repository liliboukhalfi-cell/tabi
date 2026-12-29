/* Le programme est chiffré dans tabi.dat. Sans le code, on ne peut pas le lire. Le code n'est envoyé nulle part. */
(() => {
  const form = document.getElementById("porte"), input = document.getElementById("code"), msg = document.getElementById("non");
  if (matchMedia("(prefers-color-scheme: dark)").matches) document.documentElement.dataset.theme = "dark"; else document.documentElement.dataset.theme = "light";
  const clean = s => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  let dat = null; const get = () => dat || (dat = fetch("tabi.dat").then(r => { if (!r.ok) throw 0; return r.arrayBuffer(); }).catch(e => { dat = null; throw Error("reseau"); }));
  async function enter(code) {
    const b = new Uint8Array(await get()), k = await crypto.subtle.importKey("raw", new TextEncoder().encode(clean(code)), "PBKDF2", false, ["deriveKey"]);
    const key = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: b.slice(0, 16), iterations: 600000 }, k, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const js = new TextDecoder().decode(await crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(16, 28) }, key, b.slice(28)));
    try { localStorage.setItem("tabi-code", clean(code)); } catch (e) {}
    document.getElementById("view").innerHTML = ""; const s = document.createElement("script"); s.textContent = js; document.body.appendChild(s);
  }
  const fail = e => { form.hidden = false; msg.textContent = e.message === "reseau" ? "Pas de réseau, réessaie." : "Ce n'est pas le bon code."; };
  form.addEventListener("submit", e => { e.preventDefault(); msg.textContent = "Un instant..."; enter(input.value).catch(fail); });
  let known = ""; try { known = localStorage.getItem("tabi-code") || ""; } catch (e) {}
  if (known) enter(known).catch(e => { if (e.message !== "reseau") try { localStorage.removeItem("tabi-code"); } catch (x) {} fail(e); if (e.message !== "reseau") msg.textContent = ""; }); else form.hidden = false;
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
})();
