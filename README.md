# Ma Ferme Pondeuse · My Layer Farm

A course and record-keeping app for a small poultry farm in South Kivu, DRC: layer hens (eggs), meat chickens (broilers), or both.
French, English and Swahili (draft). Works offline once opened, uses little data.

**Open the app:** https://ferme-amani.github.io/

- **Course:** 17 modules on layers and 12 modules on meat chickens, with animations, quizzes, checklists and sources, plus a glossary and a "Quick help" page for emergencies.
- **Two sides:** in Settings → *What I raise*, choose layers, meat chickens or both. With both, the 🥚/🍗 button in the top bar switches sides. Customers, money and backups are shared.
- **Meat-chicken tools:** batches with a sale-day countdown, weekly weighing against the Cobb/Ross guide, feed conversion, money and minimum price per batch, starter/grower/finisher feed stock, a batch planner, and "sell now or wait" and "cost per chicken" calculators.
- **Tools:** flocks, daily eggs (hen-day %), feed stock, health and vaccine reminders, sales and debts, expenses, customers and suppliers, market prices, projects, tasks, reports (share, print, CSV), and a business planner.
- **My price list:** one place (Market prices → 📒 My price list) for the prices used to plan. It can copy the latest market prices, both planners start from it, and each new project keeps a copy so you can see later what changed.
- **Data:** stays on the phone (browser storage). Nothing is sent to a server. Back up from Settings and send the file by WhatsApp. Settings can also export a .sqlite database, and "Restore a backup" opens either file.

## Hosting (GitHub Pages, free)

The app is plain HTML, CSS and JavaScript. There is no build step.

- **Live site:** https://ferme-amani.github.io/
- **Repository:** https://github.com/ferme-amani/ferme-amani.github.io (public, owned by the free `ferme-amani` organization)
- **Pages settings:** *Settings → Pages → Deploy from a branch*, branch `main`, folder `/ (root)`.

Because the repository is named `ferme-amani.github.io`, the app is served at the root of that address with no extra path.

### Updating the app later

1. Change the files.
2. Raise the version in `sw.js` (`var CACHE = 'layerfarm-v18'` → `v19`). Without this, phones keep the old version.
3. Commit and push to `main`:
   ```bash
   git push origin main
   ```
4. GitHub publishes it in a minute or two. The phone picks up the new version the next time the app opens with internet.

**Do not change the address.** The farm's records are stored for this exact address. If the app ever moves, make a backup first (Settings → Backup) and restore it on the new address.

## Install on the phone

1. Open https://ferme-amani.github.io/ in **Chrome** on the phone, with internet, once.
2. Menu ⋮ → **Add to Home screen** (or **Install app**).
3. From then on, open it from the home-screen icon. It works without internet.

**Important:** if Chrome's data is cleared or the phone is lost, the records are lost too. Make a backup every week (Settings → Backup) and send it by WhatsApp.

---

### En français (pour l'utilisatrice)

1. Ouvrez https://ferme-amani.github.io/ dans **Chrome**, une fois, avec internet.
2. Menu ⋮ → **Ajouter à l'écran d'accueil**.
3. Ensuite, ouvrez l'application avec l'icône. Elle marche sans internet.
4. Chaque semaine : Réglages → **Sauvegarder**, puis envoyez le fichier par WhatsApp à une personne de confiance.

## Things to check locally

- Prices are estimates from late 2026 research; replace them with real Bukavu prices in the app.
- The vaccination schedules (layers and meat chickens) and the disease tables should be checked by a local vet.
- No Bukavu prices for chicks, broiler feed or chickens were found (Nov 2026): the planner's defaults are estimates.
- The Swahili text (menus and all lessons) is a first translation and needs review by a South Kivu speaker.
