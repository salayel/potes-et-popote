# Mise en ligne du carnet de recettes

Durée : 30 à 45 minutes. Tout est gratuit.

```
Téléphone ──recette + code──▶ Relais Cloudflare ──commit──▶ Dépôt GitHub ──▶ GitHub Pages (le site)
```

## Les fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Le site (accueil, fiches, mode cuisine, formulaire) |
| `recettes.js` | **Tes** recettes, modifiables seulement par toi, dans le dépôt |
| `recettes-maison.json` | Les recettes ajoutées depuis le site (rempli par le relais) |
| `config.js` | L'adresse du relais |
| `relais/worker.js` | Le relais, à coller dans Cloudflare (il ne sert à rien dans le dépôt) |

---

## Étape 1 — Le dépôt et le site (GitHub Pages)

1. Sur github.com : **New repository** → nom `recettes` → **Public** → Create.
2. Ajoute les fichiers `index.html`, `recettes.js`, `recettes-maison.json` et `config.js`
   (**Add file → Upload files**, ou en ligne de commande).
3. **Settings → Pages** → Source : *Deploy from a branch* → Branch : `main` / `(root)` → Save.
4. Une à deux minutes plus tard, le site est en ligne sur `https://TON-PSEUDO.github.io/recettes/`.

À ce stade, tout marche, mais les recettes ajoutées restent sur le téléphone.

## Étape 2 — La clé GitHub (pour le relais)

1. github.com → photo de profil → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Nom : `carnet-recettes`. Expiration : **No expiration**, pour que le cadeau dure.
3. Repository access : **Only select repositories** → `recettes`.
4. Permissions → Repository permissions → **Contents : Read and write**. Rien d'autre.
5. Generate → **copie la clé** (elle commence par `github_pat_…`). Ne la colle nulle part ailleurs que dans Cloudflare.

> La clé ne donne accès qu'à ce dépôt, et seulement à ses fichiers.

## Étape 3 — Le relais (Cloudflare Workers)

1. Crée un compte gratuit sur dash.cloudflare.com.
2. **Workers & Pages → Create → Create Worker** → nom `carnet-recettes` → Deploy.
3. **Edit code** → efface tout → colle le contenu de `relais/worker.js` → **Deploy**.
4. Dans le Worker : **Settings → Variables and Secrets** → ajoute :

| Nom | Type | Valeur |
|---|---|---|
| `GITHUB_TOKEN` | **Secret** | la clé `github_pat_…` |
| `CODE_SECRET` | **Secret** | le code à écrire sur la carte (ex. `POIVRE`) — les majuscules ne comptent pas |
| `REPO` | Text | `TON-PSEUDO/recettes` |
| `BRANCH` | Text | `main` |
| `ALLOWED_ORIGINS` | Text | `https://TON-PSEUDO.github.io` (sans `/recettes`) |

5. Note l'adresse du Worker : `https://carnet-recettes.TON-SOUS-DOMAINE.workers.dev`.
6. Vérification : ouvre `…workers.dev/recettes` dans le navigateur, tu dois voir `[]`.

## Étape 4 — Brancher le site sur le relais

Dans le dépôt, modifie `config.js` :

```js
window.CONFIG = {
  relais: "https://carnet-recettes.TON-SOUS-DOMAINE.workers.dev"
};
```

Commit, attends une minute, puis ajoute une recette de test depuis ton téléphone et supprime-la ensuite.
Elle doit apparaître dans `recettes-maison.json` sur GitHub, avec un commit « Recette ajoutée : … ».

## Étape 5 — Le QR code

Génère un QR code **statique** qui pointe vers `https://TON-PSEUDO.github.io/recettes/`
(je peux le générer pour toi en PNG, prêt à imprimer). Évite les sites de QR « dynamiques » : ils expirent ou deviennent payants.
Sur la carte : le QR code + **le code du carnet**.

---

## Plus tard

- **Ajouter une de tes recettes** : modifie `recettes.js` dans le dépôt (le fichier est commenté).
- **Voir ce qu'il a ajouté** : l'historique des commits du dépôt.
- **Annuler un ajout** : supprime l'entrée dans `recettes-maison.json`, ou fais un revert du commit.
- **Changer le code** : modifie `CODE_SECRET` dans Cloudflare. Le téléphone redemandera le code.
- **Limites gratuites** : 100 000 requêtes par jour côté Cloudflare, ce qui est très large. Rien ne se met en veille.
