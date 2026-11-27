# Ma Ferme Pondeuse · My Layer Farm

A course and record-keeping app for a small layer-hen (egg) farm in South Kivu, DRC.
French, English and Swahili (draft). Works offline once opened, uses little data.

- **Course:** 17 modules with animations, quizzes, checklists and sources, plus a glossary and a "Quick help" page for emergencies.
- **Tools:** flocks, daily eggs (hen-day %), feed stock, health and vaccine reminders, sales and debts, expenses, customers and suppliers, market prices, projects, tasks, reports (share, print, CSV), and a business planner.
- **Data:** stays on the phone (browser storage). Nothing is sent to a server. Back up from Settings and send the file by WhatsApp.

## Put it online with GitHub Pages (free)

The app is plain HTML, CSS and JavaScript. There is no build step.

1. Create a free account on github.com if you do not have one.
2. Create a new repository, for example `layer-farm`. It must be **Public** for free GitHub Pages. Only the app's code is public; the farm's data stays on her phone.
3. Upload the contents of this folder (`index.html`, `sw.js`, `manifest.json`, `.nojekyll`, and the `css`, `js`, `icons` folders):
   - **In the browser:** in the new repository, choose *Add file → Upload files* and drag the files and folders in. Then click *Commit changes*.
   - **Or with git:**
     ```bash
     git remote add origin https://github.com/YOUR-NAME/layer-farm.git
     git push -u origin master
     ```
4. In the repository, open *Settings → Pages*. Under *Build and deployment*, choose *Deploy from a branch*, pick the branch (`master` or `main`) and the folder `/ (root)`, and click *Save*.
5. After a minute or two the app is at `https://YOUR-NAME.github.io/layer-farm/`.

### Updating the app later

Change the files, then raise the version in `sw.js` (`var CACHE = 'layerfarm-v6'` → `v7`) and upload again. The phone picks up the new version the next time the app opens with internet.

## Install on the phone

1. Open the link in **Chrome** on the phone, with internet, once.
2. Menu ⋮ → **Add to Home screen** (or **Install app**).
3. From then on, open it from the home-screen icon. It works without internet.

**Important:** if Chrome's data is cleared or the phone is lost, the records are lost too. Make a backup every week (Settings → Backup) and send it by WhatsApp.

---

### En français (pour l'utilisatrice)

1. Ouvrez le lien dans **Chrome**, une fois, avec internet.
2. Menu ⋮ → **Ajouter à l'écran d'accueil**.
3. Ensuite, ouvrez l'application avec l'icône. Elle marche sans internet.
4. Chaque semaine : Réglages → **Sauvegarder**, puis envoyez le fichier par WhatsApp à une personne de confiance.

## Things to check locally

- Prices are estimates from late 2026 research; replace them with real Bukavu prices in the app.
- The vaccination schedule and the disease table should be checked by a local vet.
- The Swahili text is a draft and needs review by a South Kivu speaker; lessons are not yet translated into Swahili (they show French).
