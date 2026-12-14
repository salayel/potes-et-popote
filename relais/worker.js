/*
  RELAIS DU CARNET POTES & POPOTE (Cloudflare Worker, offre gratuite)
  -------------------------------------------------------------------
  Garde les recettes ajoutées depuis le site dans un espace KV de Cloudflare :
  tout le monde les voit tout de suite, sans clé GitHub à gérer.

  Réglages (wrangler.toml / secrets) :
    CARNET           espace KV (liaison)
    CODE_SECRET      (secret)  le code à taper pour ajouter une recette
    ALLOWED_ORIGINS            ex. "https://ton-pseudo.github.io"

  Routes :
    GET    /recettes           liste des recettes ajoutées (public)
    GET    /photos/:nom        photo d'une recette ajoutée (public)
    POST   /recettes           { code, recette }           ajoute
    PUT    /recettes/:slug     { code, recette }           modifie
    DELETE /recettes/:slug     { code }                    supprime
*/

const CATEGORIES = ["entree", "plat", "dessert", "apero"];
const MAX_PHOTO = 1_600_000; // caractères base64 (~1,2 Mo)
const FICHIER = "recettes-maison.json";

export default {
  async fetch(req, env) {
    const origine = req.headers.get("Origin") || "";
    const autorisees = (env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
    const origineOk = autorisees.includes(origine) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origine);
    const cors = {
      "Access-Control-Allow-Origin": origineOk ? origine : (autorisees[0] || "*"),
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      "Vary": "Origin"
    };
    const rep = (data, status = 200) => new Response(JSON.stringify(data), {
      status, headers: { ...cors, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
    });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });

    try {
      const url = new URL(req.url);
      const ph = url.pathname.match(/^\/photos\/([a-z0-9-]{1,120}\.(?:jpg|png|webp))$/);
      if (ph && req.method === "GET") {
        const o = await env.CARNET.getWithMetadata("photo:" + ph[1], { type: "arrayBuffer" });
        if (!o.value) return new Response("introuvable", { status: 404, headers: cors });
        return new Response(o.value, { headers: { ...cors, "Content-Type": (o.metadata && o.metadata.type) || "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable" } });
      }
      const m = url.pathname.match(/^\/recettes(?:\/([a-z0-9-]{1,80}))?\/?$/);
      if (!m) return rep({ erreur: "introuvable" }, 404);
      const slug = m[1];
      const gh = stockage(env, url.origin);

      if (req.method === "GET") {
        if (slug) return rep({ erreur: "introuvable" }, 404);
        return rep((await gh.lireListe()).liste);
      }
      if (!["POST", "PUT", "DELETE"].includes(req.method)) return rep({ erreur: "methode" }, 405);
      if (autorisees.length && !origineOk) return rep({ erreur: "origine" }, 403);

      const corps = await req.json().catch(() => null);
      if (!corps || typeof corps.code !== "string" || !env.CODE_SECRET ||
          corps.code.trim().toUpperCase() !== String(env.CODE_SECRET).trim().toUpperCase()) {
        await new Promise(r => setTimeout(r, 700));
        return rep({ erreur: "code" }, 401);
      }

      if (req.method === "POST") {
        if (slug) return rep({ erreur: "introuvable" }, 404);
        const rec = nettoyer(corps.recette);
        if (rec.erreur) return rep(rec, 400);
        rec.slug = "maison-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        rec.ajouteLe = new Date().toISOString().slice(0, 10);
        rec.photo = await gererPhoto(gh, corps.recette.photo, null, rec);
        await gh.modifierListe(l => { l.push(rec); return l; }, `Recette ajoutée : ${rec.titre}`);
        return rep(rec, 201);
      }

      if (!slug) return rep({ erreur: "introuvable" }, 404);
      const { liste } = await gh.lireListe();
      const ancienne = liste.find(r => r.slug === slug);
      if (!ancienne) return rep({ erreur: "introuvable" }, 404);

      if (req.method === "PUT") {
        const rec = nettoyer(corps.recette);
        if (rec.erreur) return rep(rec, 400);
        rec.slug = slug;
        rec.ajouteLe = ancienne.ajouteLe;
        rec.photo = await gererPhoto(gh, corps.recette.photo, ancienne.photo, rec);
        await gh.modifierListe(l => l.map(r => r.slug === slug ? rec : r), `Recette modifiée : ${rec.titre}`);
        return rep(rec);
      }

      // DELETE
      await gh.modifierListe(l => l.filter(r => r.slug !== slug), `Recette supprimée : ${ancienne.titre}`);
      if (ancienne.photo) await gh.supprimerFichier(gh.cheminDepuisUrl(ancienne.photo), `Photo supprimée : ${ancienne.titre}`).catch(() => {});
      return rep({ ok: true });
    } catch (e) {
      return rep({ erreur: "serveur", detail: String(e && e.message || e) }, 500);
    }
  }
};

/* ---------- validation : on ne garde que ce qu'on attend ---------- */
function texte(v, max) { return typeof v === "string" ? v.trim().slice(0, max) : ""; }
function entier(v, min, max, defaut) { const n = parseInt(v, 10); return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : defaut; }

function nettoyer(r) {
  if (!r || typeof r !== "object") return { erreur: "recette" };
  const ingredients = (Array.isArray(r.ingredients) ? r.ingredients : []).slice(0, 60).map(g => {
    const o = { n: texte(g && g.n, 140) };
    const q = Number(g && g.q);
    if (g && g.q != null && Number.isFinite(q) && q > 0 && q < 100000) { o.q = Math.round(q * 1000) / 1000; o.u = texte(g.u, 20); }
    return o;
  }).filter(g => g.n);
  const etapes = (Array.isArray(r.etapes) ? r.etapes : []).slice(0, 40).map(e => {
    const o = { t: texte(e && e.t, 1500) };
    const m = parseInt(e && e.minuteur, 10);
    if (m > 0) o.minuteur = Math.min(m, 2880);
    return o;
  }).filter(e => e.t);
  const rec = {
    titre: texte(r.titre, 80),
    sousTitre: texte(r.sousTitre, 140),
    categorie: CATEGORIES.includes(r.categorie) ? r.categorie : "plat",
    temps: entier(r.temps, 1, 5000, 30),
    niveau: entier(r.niveau, 1, 3, 1),
    personnes: entier(r.personnes, 1, 60, 4),
    coupDeCoeur: r.coupDeCoeur === true,
    note: texte(r.note, 800),
    ingredients, etapes
  };
  if (!rec.titre) return { erreur: "titre" };
  if (!ingredients.length) return { erreur: "ingredients" };
  if (!etapes.length) return { erreur: "etapes" };
  return rec;
}

/* photo : data URL = nouvelle photo ; même URL qu'avant = on garde ; sinon = pas de photo */
async function gererPhoto(gh, envoyee, ancienne, rec) {
  if (typeof envoyee === "string" && envoyee === ancienne) return ancienne;
  if (ancienne) await gh.supprimerFichier(gh.cheminDepuisUrl(ancienne), `Photo remplacée : ${rec.titre}`).catch(() => {});
  if (typeof envoyee === "string") {
    const m = envoyee.match(/^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/);
    if (m && m[2].length <= MAX_PHOTO) {
      const chemin = `photos/maison/${rec.slug}-${Date.now().toString(36)}.${m[1] === "jpeg" ? "jpg" : m[1]}`;
      await gh.ecrireFichier(chemin, m[2], `Photo : ${rec.titre}`);
      return gh.urlBrute(chemin);
    }
  }
  return null;
}

/* ---------- Stockage KV (même interface qu'avant) ---------- */
function stockage(env, origine) {
  const KV = env.CARNET;
  async function lireListe() {
    const liste = await KV.get("recettes", { type: "json" });
    return { liste: Array.isArray(liste) ? liste : [] };
  }
  async function modifierListe(transformer) {
    const { liste } = await lireListe();
    const nouvelle = transformer(liste);
    await KV.put("recettes", JSON.stringify(nouvelle));
    return nouvelle;
  }
  async function ecrireFichier(chemin, base64) {
    const nom = chemin.split("/").pop();
    const bin = atob(base64);
    const octets = Uint8Array.from(bin, c => c.charCodeAt(0));
    const ext = nom.split(".").pop();
    await KV.put("photo:" + nom, octets, { metadata: { type: ext === "jpg" ? "image/jpeg" : "image/" + ext } });
  }
  async function supprimerFichier(chemin) {
    if (chemin) await KV.delete("photo:" + chemin.split("/").pop());
  }
  return {
    lireListe, modifierListe, ecrireFichier, supprimerFichier,
    urlBrute: chemin => origine + "/photos/" + chemin.split("/").pop(),
    cheminDepuisUrl: u => (typeof u === "string" && u.startsWith(origine + "/photos/")) ? u.slice(origine.length + 1) : null
  };
}

/* base64 <-> texte UTF-8 (accents compris) */
function enBase64(txt) {
  const octets = new TextEncoder().encode(txt);
  let bin = "";
  for (let i = 0; i < octets.length; i += 0x8000) bin += String.fromCharCode(...octets.subarray(i, i + 0x8000));
  return btoa(bin);
}
function deBase64(b64) {
  const bin = atob(b64.replace(/\s/g, ""));
  return new TextDecoder().decode(Uint8Array.from(bin, c => c.charCodeAt(0)));
}
