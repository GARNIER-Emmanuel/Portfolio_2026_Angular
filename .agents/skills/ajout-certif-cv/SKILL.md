---
name: ajout-certif-cv
description: >-
  Automatise le passage d'une certification au statut obtained dans CV_2026 à partir
  de son PDF : copie du PDF dans public/certifications/, génération des PNG
  1684x1191 et 640x452 via script Python, mise à jour data-only de
  src/app/shared/data/certification.data.ts, vérifications et commit/push optionnel.
  Utiliser dès que l'utilisateur fournit un PDF de badge/certification ou demande
  d'ajouter ou de valider une formation obtenue dans le CV.
---

# Ajout d'une certification obtenue (`CV_2026`)

Ce skill reproduit le workflow standard pour valider une formation/certification obtenue sans altérer le front ni la logique métier.

## Périmètre strict

- **Modifier uniquement les données et assets** : `public/certifications/*` et `src/app/shared/data/certification.data.ts`.
- **Ne pas modifier** les templates HTML, le CSS, les composants TS, la logique métier, ni les fichiers `.spec.ts`.
- **Ne pas modifier** `src/locale/messages.xlf` ni `src/locale/messages.en.xlf` lors du passage d'une entrée existante de `in_progress` à `obtained` : conserver `description` (`$localize`:@@certif_XX_desc:...) intacte. (N'éditer les `.xlf` que si l'utilisateur demande explicitement de créer une nouvelle entrée absente de `certification.data.ts`.)

## Étapes

### 1. Localiser le PDF et choisir le slug

1. Repérer le PDF source (fichier joint dans `<appDataDir>\brain\<conversation-id>\.user_uploaded\` ou chemin local fourni).
2. Lire `src/app/shared/data/certification.data.ts` pour identifier l'entrée ciblée (ex. `id: '21'`, `status: 'in_progress'`) et lister `public/certifications/` pour éviter toute collision de nommage (ex. distinguer `claude-code-101` de `claude-code` qui appartient à Dyma).
3. Choisir un `--slug` en kebab-case explicite (ex. `claude-code-101`, `claude-code-in-action`, `intro-mcp`).

### 2. Générer le PDF et les deux PNG

Exécuter le script référent [generate_certif_assets.py](./scripts/generate_certif_assets.py) :

```bash
python .agents/skills/ajout-certif-cv/scripts/generate_certif_assets.py --pdf "<chemin_pdf>" --slug "<slug>"
```

- Pour un organisme autre que Claude Academy, passer `--pdf-name "<nom_fichier.pdf>"` (ex. `certification-<slug>.pdf`).
- Le script refuse d'écraser un fichier existant par sécurité (passer `--force` uniquement si un remplacement est voulu).
- Le script affiche un JSON contenant `pdf`, `image`, `image_minimize`, `full_size`, `min_size`, `verify_url` et `extracted_text`.
- Inspecter visuellement `public/certifications/certif-<slug>.png` avec `read_file` pour vérifier la netteté, le texte et les marges blanches latérales.

### 3. Mettre à jour `src/app/shared/data/certification.data.ts`

Sur l'entrée existante concernée, renseigner uniquement ces champs (en laissant `description` inchangée) :

```ts
image: 'certifications/certif-<slug>.png',
image_minimize: 'certifications/certif-<slug>-640-452.png',
obtained_date: '2026', // année de délivrance lue sur le PDF
// description intacte
site: 'Claude Academy',
link: '<verify_url_ou_lien_badge>',
pdf: 'certifications/<nom_pdf>',
kind: 'formation', // 'certification' | 'formation' (lors de la création d'une nouvelle entrée)
status: 'obtained'
```

*(Si la certification n'existe pas encore dans `certification.data.ts`, lui attribuer le prochain `id` libre, la placer dans le groupe approprié, et ajouter les unités `$localize` correspondantes dans `src/locale/messages.xlf` et `src/locale/messages.en.xlf`.)*

### 4. Vérifier

1. Contrôler `git status --short` et `git diff` : seuls `src/app/shared/data/certification.data.ts` et les 3 nouveaux fichiers de `public/certifications/` doivent apparaître.
2. Vérifier les types TypeScript :
   `npx tsc --noEmit`
3. Vérifier le build de production :
   `npm run build`
   *(En environnement sandbox sans réseau, `ng build` échoue avec un HTTP 403 lors de l'inlining Google Fonts `Geist` : annuler l'éventuelle tâche résiduelle puis relancer `npm run build` hors sandbox.)*
4. Note : plusieurs fichiers `.spec.ts` préexistants échouent sur des `input()` requis non fournis dans les tests générés par la CLI — ne pas les modifier dans le cadre d'un ajout data-only.

### 5. Commit et push (si demandé)

1. Stager explicitement uniquement les 4 fichiers concernés et committer :
   `git add src/app/shared/data/certification.data.ts public/certifications/<pdf> public/certifications/certif-<slug>.png public/certifications/certif-<slug>-640-452.png`
   `git commit -m "feat(certifications): mark <Nom> as obtained with badge assets"`
2. Pousser en commande séparée :
   `git push origin main`
3. Confirmer avec `git status` et `git log -n 1 --stat`.
