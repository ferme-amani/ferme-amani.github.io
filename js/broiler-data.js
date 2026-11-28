/* Meat chickens (broilers): reference data and interface words.
   A farm can raise layers, broilers or both (Settings → What I raise). Flocks with kind 'broiler' are "batches".
   Numbers marked as guides come from breed management guides (ideal conditions); small farms usually do less well. */

/* interface words: one line per key, [français, English, Kiswahili] */
(function (W) { Object.keys(W).forEach(function (k) { STR.fr[k] = W[k][0]; STR.en[k] = W[k][1]; STR.sw[k] = W[k][2]; }); })({
  // farm type and switch
  farm_type: ['Ce que j’élève', 'What I raise', 'Ninachofuga'],
  farm_type_hint: ['Vous pourrez changer plus tard dans Paramètres.', 'You can change this later in Settings.', 'Unaweza kubadilisha baadaye katika Mipangilio.'],
  ft_layer: ['Pondeuses (œufs)', 'Layers (eggs)', 'Kuku wa mayai'],
  ft_broiler: ['Poulets de chair', 'Meat chickens', 'Kuku wa nyama'],
  ft_both: ['Les deux', 'Both', 'Wote wawili'],
  ft_layer_d: ['Des poules qui pondent pendant environ 1 an et demi. Revenu chaque semaine, mais il faut attendre ≈ 5 mois si on part de poussins.', 'Hens that lay for about a year and a half. Income every week, but about 5 months of waiting if you start with chicks.', 'Kuku wanaotaga kwa takriban mwaka mmoja na nusu. Mapato kila wiki, lakini kusubiri ≈ miezi 5 ukianza na vifaranga.'],
  ft_broiler_d: ['Des poulets qu’on vend pour la viande après 5 à 8 semaines (ou 10 à 12 semaines pour les races améliorées). On sait vite si la bande a gagné de l’argent.', 'Chickens sold for meat after 5 to 8 weeks (or 10 to 12 weeks for improved breeds). You quickly know whether the batch made money.', 'Kuku wanaouzwa kwa nyama baada ya wiki 5 hadi 8 (au wiki 10 hadi 12 kwa mbegu zilizoboreshwa). Unajua haraka kama kundi limeleta faida.'],
  ft_both_d: ['Un bouton 🥚/🍗 en haut de l’écran passe d’un côté à l’autre. Clients, argent et sauvegarde sont communs.', 'A 🥚/🍗 button at the top switches between the two sides. Customers, money and backup are shared.', 'Kitufe 🥚/🍗 juu ya skrini kinabadilisha upande. Wateja, pesa na nakala ni za pamoja.'],
  ob_type: ['Que voulez-vous élever ?', 'What do you want to raise?', 'Unataka kufuga nini?'],
  switch_mode: ['Changer : pondeuses ou poulets de chair', 'Switch: layers or meat chickens', 'Badilisha: kuku wa mayai au wa nyama'],
  b_app_name: ['Ma Ferme Avicole', 'My Poultry Farm', 'Shamba Langu la Kuku'],
  b_nav_flocks: ['Bandes', 'Batches', 'Makundi'],
  course_other: ['Il y a aussi un cours {c}.', 'There is also a course on {c}.', 'Kuna pia somo la {c}.'],
  b_ob_flock: ['Avez-vous déjà une bande ?', 'Do you already have a batch?', 'Una kundi tayari?'],
  b_ob_flock_help: ['Une « bande » = des poussins d’un jour arrivés le même jour et vendus ensemble.', 'A “batch” = day-old chicks that arrived on the same day and are sold together.', '“Kundi” = vifaranga wa siku moja waliofika siku moja na wanaouzwa pamoja.'],
  b_ob_have: ['Oui, ajouter ma bande', 'Yes, add my batch', 'Ndiyo, ongeza kundi langu'],
  b_news_title: ['Nouveau : les poulets de chair', 'New: meat chickens', 'Mpya: kuku wa nyama'],
  b_news_text: ['Un cours et des outils pour élever des poulets de chair, à côté de vos pondeuses. Vos données actuelles ne changent pas.', 'A course and tools for raising meat chickens, next to your layers. Your current records do not change.', 'Somo na zana za kufuga kuku wa nyama, pamoja na kuku wako wa mayai. Kumbukumbu zako za sasa hazibadiliki.'],
  b_news_yes: ['Activer', 'Turn on', 'Washa'],
  b_news_no: ['Non merci', 'No thanks', 'Hapana, asante'],
  // feed and stages
  feed_b_starter: ['Aliment démarrage chair', 'Broiler starter feed', 'Chakula cha kuanzia (nyama)'],
  feed_b_grower: ['Aliment croissance chair', 'Broiler grower feed', 'Chakula cha kukuza (nyama)'],
  feed_b_finisher: ['Aliment finition chair', 'Broiler finisher feed', 'Chakula cha kumalizia (nyama)'],
  stage_b_starter: ['Démarrage', 'Starter', 'Kuanzia'],
  stage_b_grower: ['Croissance', 'Grower', 'Kukua'],
  stage_b_finisher: ['Finition', 'Finisher', 'Kumalizia'],
  // sales
  i_broilers: ['Poulets de chair', 'Meat chickens', 'Kuku wa nyama'],
  u_bird_live: ['oiseau vivant', 'live bird', 'kuku hai'],
  u_kg_live: ['kg vivant', 'kg live', 'kg hai'],
  u_bird_dressed: ['poulet abattu', 'dressed bird', 'kuku aliyechinjwa'],
  u_kg: ['kg', 'kg', 'kg'],
  u_dressed: ['poulet abattu', 'dressed bird', 'kuku aliyechinjwa'],
  b_birds_in_sale: ['Nombre d’oiseaux dans cette vente', 'Number of birds in this sale', 'Idadi ya kuku katika mauzo haya'],
  b_birds_in_sale_h: ['Pour enlever les oiseaux vendus de la bande.', 'To take the sold birds out of the batch.', 'Ili kuondoa kuku waliouzwa kwenye kundi.'],
  b_kg_per_bird: ['kg par oiseau', 'kg per bird', 'kg kwa kuku'],
  b_from_batch: ['De quelle bande ?', 'From which batch?', 'Kutoka kundi gani?'],
  b_for_batch: ['Pour quelle bande ?', 'For which batch?', 'Kwa kundi gani?'],
  b_for_batch_h: ['Choisissez la bande pour voir son vrai bénéfice. Laissez « toute la ferme » pour le loyer, le salaire, etc.', 'Choose the batch to see its real profit. Leave “whole farm” for rent, wages, etc.', 'Chagua kundi ili uone faida yake halisi. Acha “shamba lote” kwa kodi, mshahara, n.k.'],
  b_whole_farm: ['toute la ferme', 'whole farm', 'shamba lote'],
  // prices
  pi_b_live_bird: ['Poulet de chair vivant (par oiseau)', 'Live meat chicken (per bird)', 'Kuku wa nyama hai (kwa kuku)'],
  pi_b_live_kg: ['Poulet de chair vivant (par kg)', 'Live meat chicken (per kg)', 'Kuku wa nyama hai (kwa kg)'],
  pi_b_dressed_kg: ['Poulet abattu (par kg)', 'Dressed chicken (per kg)', 'Kuku aliyechinjwa (kwa kg)'],
  pi_b_doc: ['Poussin chair d’un jour', 'Day-old broiler chick', 'Kifaranga wa nyama wa siku moja'],
  pi_feed_b_starter: ['Aliment démarrage chair (sac 50 kg)', 'Broiler starter (50 kg bag)', 'Chakula cha kuanzia (gunia kg 50)'],
  pi_feed_b_grower: ['Aliment croissance chair (sac 50 kg)', 'Broiler grower (50 kg bag)', 'Chakula cha kukuza (gunia kg 50)'],
  pi_feed_b_finisher: ['Aliment finition chair (sac 50 kg)', 'Broiler finisher (50 kg bag)', 'Chakula cha kumalizia (gunia kg 50)'],
  // competitors
  b_comp_help: ['Notez le prix d’un poulet chez les autres vendeurs chaque mois : poulets du village, autres fermes, poulet congelé importé. Le poulet congelé est souvent moins cher : vendez la fraîcheur, la livraison et un poids régulier.', 'Record what others charge for a chicken every month: village chickens, other farms, imported frozen chicken. Frozen chicken is often cheaper: sell freshness, delivery and steady weight.', 'Andika bei ya kuku kwa wauzaji wengine kila mwezi: kuku wa kienyeji, mashamba mengine, kuku wa barafu kutoka nje. Kuku wa barafu mara nyingi ni rahisi: uza ubichi, kufikisha kwa mteja na uzito unaolingana.'],
  b_comp_price: ['Leur prix par poulet', 'Their price per chicken', 'Bei yao kwa kuku'],
  b_comp_birds: ['Taille (poulets par bande, environ)', 'Size (birds per batch, about)', 'Ukubwa (kuku kwa kundi, takriban)'],
  // alerts
  al_withdraw_b: ['Traitement en cours ({p}) : ne vendez pas les poulets pour la viande avant le {d}.', 'Treatment running ({p}): do not sell the chickens for meat before {d}.', 'Matibabu yanaendelea ({p}): usiuze kuku kwa nyama kabla ya {d}.'],
  al_b_withdraw_sale: ['{f} : le délai d’attente du médicament finit le {d}, après la date de vente prévue. Ne vendez pas avant.', '{f}: the medicine withdrawal ends on {d}, after the planned sale date. Do not sell before then.', '{f}: muda wa kusubiri wa dawa unaisha {d}, baada ya tarehe ya kuuza. Usiuze kabla ya hapo.'],
  al_b_sale_soon: ['{f} : vente prévue dans {d} jours. Prévenez vos clients maintenant.', '{f}: sale planned in {d} days. Tell your customers now.', '{f}: mauzo yamepangwa baada ya siku {d}. Waambie wateja wako sasa.'],
  al_b_sale_late: ['{f} a dépassé la date de vente de {d} jours. Chaque jour de plus coûte de l’aliment.', '{f} is {d} days past its sale date. Every extra day costs feed.', '{f} imepita tarehe ya kuuza kwa siku {d}. Kila siku ya ziada inagharimu chakula.'],
  al_b_weigh: ['{f} : pas de pesée depuis {d} jours. Pesez 10 oiseaux.', '{f}: not weighed for {d} days. Weigh 10 birds.', '{f}: hawajapimwa kwa siku {d}. Pima kuku 10.'],
  al_b_slow: ['{f} : poids moyen {w} g, le guide dit ≈ {g} g. Ils grandissent lentement.', '{f}: average weight {w} g, the guide says ≈ {g} g. They are growing slowly.', '{f}: uzito wa wastani g {w}, mwongozo unasema ≈ g {g}. Wanakua polepole.'],
  // batches
  b_add_batch: ['Nouvelle bande', 'New batch', 'Kundi jipya'],
  b_batch_hint: ['Une « bande » = des poussins d’un jour arrivés le même jour. On les élève ensemble et on les vend ensemble (tout plein, tout vide).', 'A “batch” = day-old chicks that arrived on the same day. They are raised together and sold together (all in, all out).', '“Kundi” = vifaranga wa siku moja waliofika siku moja. Wanalelewa pamoja na kuuzwa pamoja (wote ndani, wote nje).'],
  b_batches: ['Bandes de poulets de chair', 'Meat chicken batches', 'Makundi ya kuku wa nyama'],
  b_target_days: ['Âge de vente prévu (jours)', 'Planned sale age (days)', 'Umri wa kuuza uliopangwa (siku)'],
  b_target_hint: ['Poulets de chair (Cobb, Ross) : 35 à 49 jours. Races améliorées (Sasso, Kuroiler) : 70 à 84 jours.', 'Broilers (Cobb, Ross): 35 to 49 days. Improved breeds (Sasso, Kuroiler): 70 to 84 days.', 'Kuku wa nyama (Cobb, Ross): siku 35 hadi 49. Mbegu zilizoboreshwa (Sasso, Kuroiler): siku 70 hadi 84.'],
  b_day_of: ['Jour {a} / {b}', 'Day {a} / {b}', 'Siku {a} / {b}'],
  b_sale_in: ['Vente dans {d} j · {date}', 'Sale in {d} days · {date}', 'Kuuza baada ya siku {d} · {date}'],
  b_sale_today: ['Jour de vente prévu : aujourd’hui', 'Planned sale day: today', 'Siku ya kuuza: leo'],
  b_sale_past: ['{d} j après la date de vente prévue', '{d} days past the planned sale date', 'Siku {d} baada ya tarehe ya kuuza'],
  b_avg_weight: ['Poids moyen', 'Average weight', 'Uzito wa wastani'],
  b_weigh_now: ['Peser', 'Weigh', 'Pima'],
  b_weights: ['Pesées', 'Weighing', 'Kupima uzito'],
  b_add_weigh: ['Pesée', 'Weighing', 'Kupima uzito'],
  b_n_weighed: ['Nombre d’oiseaux pesés', 'Number of birds weighed', 'Idadi ya kuku waliopimwa'],
  b_total_kg: ['Poids total de ces oiseaux (kg)', 'Total weight of these birds (kg)', 'Uzito wa jumla wa kuku hawa (kg)'],
  b_total_kg_h: ['Prenez des oiseaux dans plusieurs coins du poulailler, pas seulement les plus faciles à attraper.', 'Take birds from several corners of the house, not only the easiest to catch.', 'Chukua kuku kutoka pembe kadhaa za banda, si wale rahisi kukamata tu.'],
  b_avg_g: ['Moyenne', 'Average', 'Wastani'],
  b_guide_g: ['Guide de la race', 'Breed guide', 'Mwongozo wa mbegu'],
  b_growth_curve: ['Croissance (poids moyen)', 'Growth (average weight)', 'Ukuaji (uzito wa wastani)'],
  b_curve_note: ['Le guide = conditions idéales (Cobb/Ross). Dans une petite ferme, 10 à 20 % de moins est courant.', 'The guide = ideal conditions (Cobb/Ross). On a small farm, 10 to 20% less is common.', 'Mwongozo = hali bora (Cobb/Ross). Katika shamba dogo, 10 hadi 20% chini ni kawaida.'],
  b_batch_money: ['L’argent de cette bande', 'This batch’s money', 'Pesa za kundi hili'],
  b_cost_chicks: ['Poussins', 'Chicks', 'Vifaranga'],
  b_cost_feed: ['Aliment donné', 'Feed given', 'Chakula kilichotolewa'],
  b_cost_meds: ['Médicaments et vaccins', 'Medicines and vaccines', 'Dawa na chanjo'],
  b_cost_other: ['Autres dépenses de la bande', 'Other batch expenses', 'Matumizi mengine ya kundi'],
  b_cost_total: ['Total des coûts', 'Total costs', 'Jumla ya gharama'],
  b_income: ['Ventes', 'Sales', 'Mauzo'],
  b_result: ['Résultat pour l’instant', 'Result so far', 'Matokeo hadi sasa'],
  b_be_bird: ['Prix minimum par oiseau restant', 'Minimum price per remaining bird', 'Bei ya chini kwa kuku aliyebaki'],
  b_be_kg: ['Prix minimum par kg vivant', 'Minimum price per kg live', 'Bei ya chini kwa kg hai'],
  b_be_help: ['En dessous de ce prix, vous perdez de l’argent sur cette bande (aliment déjà payé compris).', 'Below this price you lose money on this batch (feed already paid included).', 'Chini ya bei hii unapata hasara kwa kundi hili (pamoja na chakula kilicholipwa).'],
  b_fcr: ['Indice de consommation', 'Feed conversion (FCR)', 'Ubadilishaji wa chakula (FCR)'],
  b_fcr_help: ['Kg d’aliment pour faire 1 kg de poulet vivant. Plus petit = mieux. Estimation avec la dernière pesée.', 'Kg of feed to make 1 kg of live chicken. Smaller = better. Estimate from the last weighing.', 'Kg za chakula kutengeneza kg 1 ya kuku hai. Ndogo = bora. Makadirio kutoka upimaji wa mwisho.'],
  b_feed_per_bird: ['Aliment par oiseau (cumul)', 'Feed per bird (so far)', 'Chakula kwa kuku (hadi sasa)'],
  b_no_batch: ['Ajoutez d’abord une bande de poussins.', 'First add a batch of chicks.', 'Kwanza ongeza kundi la vifaranga.'],
  b_birds_sold: ['Oiseaux vendus', 'Birds sold', 'Kuku waliouzwa'],
  b_kg_sold: ['Kg vendus', 'Kg sold', 'Kg zilizouzwa'],
  b_whole_farm_money: ['Argent de toute la ferme (pondeuses + chair)', 'Whole farm money (layers + meat)', 'Pesa za shamba lote (mayai + nyama)'],
  b_batch_results: ['Résultats par bande', 'Results per batch', 'Matokeo kwa kundi'],
  b_days: ['jours', 'days', 'siku'],
  b_per_bird: ['par oiseau', 'per bird', 'kwa kuku'],
  b_close_hint: ['Quand tous les oiseaux sont vendus : clôturez la bande, nettoyez et laissez le poulailler vide 2 semaines.', 'When all birds are sold: close the batch, clean, and leave the house empty for 2 weeks.', 'Kuku wote wakiuzwa: funga kundi, safisha, na acha banda tupu wiki 2.'],
  b_sell: ['Vendre', 'Sell', 'Uza'],
  b_dead_pct: ['morts', 'dead', 'wamekufa'],
  b_weigh_live_ok: ['Proche du guide 👍', 'Close to the guide 👍', 'Karibu na mwongozo 👍'],
  b_weigh_live_low: ['Plus bas que le guide : vérifiez aliment, eau, chaleur.', 'Below the guide: check feed, water, heat.', 'Chini ya mwongozo: angalia chakula, maji, joto.'],
  // planner
  b_plan_intro: ['Combien coûte une bande et combien elle rapporte. Changez les chiffres verts avec les vrais prix de Bukavu.', 'What a batch costs and what it brings in. Change the green numbers to real Bukavu prices.', 'Kundi linagharimu kiasi gani na linaleta kiasi gani. Badilisha namba za kijani kwa bei halisi za Bukavu.'],
  b_plan_advice: ['Notre conseil pour une débutante : une première bande de 100 à 200 poussins. On apprend le démarrage (les 2 premières semaines, les plus risquées) sur un petit nombre. Trouvez les acheteurs AVANT d’acheter les poussins.', 'Our advice for a beginner: a first batch of 100 to 200 chicks. You learn brooding (the first 2 weeks, the riskiest) on a small number. Find buyers BEFORE buying the chicks.', 'Ushauri wetu kwa anayeanza: kundi la kwanza la vifaranga 100 hadi 200. Unajifunza kulea vifaranga (wiki 2 za kwanza, zenye hatari zaidi) kwa idadi ndogo. Tafuta wanunuzi KABLA ya kununua vifaranga.'],
  b_plan_birds: ['Poussins par bande', 'Chicks per batch', 'Vifaranga kwa kundi'],
  b_plan_chick: ['Prix d’un poussin d’un jour', 'Price of one day-old chick', 'Bei ya kifaranga mmoja wa siku moja'],
  b_plan_feed: ['Prix moyen d’un sac d’aliment chair (50 kg)', 'Average price of a bag of broiler feed (50 kg)', 'Bei ya wastani ya gunia la chakula cha nyama (kg 50)'],
  b_plan_weight: ['Poids vivant à la vente (kg)', 'Live weight at sale (kg)', 'Uzito hai wakati wa kuuza (kg)'],
  b_plan_fcr: ['Indice de consommation (kg d’aliment par kg de poulet)', 'Feed conversion (kg feed per kg chicken)', 'Ubadilishaji wa chakula (kg chakula kwa kg kuku)'],
  b_plan_fcr_h: ['Guides : ≈ 1,6–1,7. Petite ferme : souvent 1,9–2,3 (estimation).', 'Guides: ≈ 1.6–1.7. Small farm: often 1.9–2.3 (estimate).', 'Miongozo: ≈ 1,6–1,7. Shamba dogo: mara nyingi 1,9–2,3 (makadirio).'],
  b_plan_mort: ['Mortalité attendue (%)', 'Expected deaths (%)', 'Vifo vinavyotarajiwa (%)'],
  b_plan_days: ['Âge de vente (jours)', 'Sale age (days)', 'Umri wa kuuza (siku)'],
  b_plan_down: ['Vide sanitaire entre deux bandes (jours)', 'Empty, clean house between batches (days)', 'Banda tupu na safi kati ya makundi (siku)'],
  b_plan_sellby: ['Je vends', 'I sell', 'Ninauza'],
  b_sell_bird: ['par oiseau', 'per bird', 'kwa kuku'],
  b_sell_kg: ['au kg vivant', 'per kg live', 'kwa kg hai'],
  b_plan_price_bird: ['Prix de vente par oiseau', 'Selling price per bird', 'Bei ya kuuza kwa kuku'],
  b_plan_price_kg: ['Prix de vente par kg vivant', 'Selling price per kg live', 'Bei ya kuuza kwa kg hai'],
  b_plan_heat: ['Chauffage des poussins (charbon…) par bande', 'Heating the chicks (charcoal…) per batch', 'Kupasha vifaranga joto (mkaa…) kwa kundi'],
  b_plan_meds: ['Vaccins et médicaments par oiseau', 'Vaccines and medicines per bird', 'Chanjo na dawa kwa kuku'],
  b_plan_other: ['Litière, transport et autres par bande', 'Litter, transport and other per batch', 'Matandiko, usafiri na mengine kwa kundi'],
  b_plan_labour: ['Main-d’œuvre par mois', 'Labour per month', 'Mshahara kwa mwezi'],
  b_plan_house: ['Poulailler et matériel (une seule fois)', 'House and equipment (one time)', 'Banda na vifaa (mara moja)'],
  b_pr_title: ['Résultat d’une bande', 'Result of one batch', 'Matokeo ya kundi moja'],
  b_pr_sold: ['Oiseaux vendus', 'Birds sold', 'Kuku watakaouzwa'],
  b_pr_bags: ['Sacs d’aliment (50 kg)', 'Feed bags (50 kg)', 'Magunia ya chakula (kg 50)'],
  b_pr_cost: ['Coûts d’une bande', 'Costs of one batch', 'Gharama za kundi moja'],
  b_pr_income: ['Ventes d’une bande', 'Sales of one batch', 'Mauzo ya kundi moja'],
  b_pr_profit: ['Bénéfice par bande', 'Profit per batch', 'Faida kwa kundi'],
  b_pr_per_bird: ['Bénéfice par oiseau', 'Profit per bird', 'Faida kwa kuku'],
  b_pr_be_bird: ['Prix minimum par oiseau', 'Minimum price per bird', 'Bei ya chini kwa kuku'],
  b_pr_be_kg: ['Prix minimum par kg vivant', 'Minimum price per kg live', 'Bei ya chini kwa kg hai'],
  b_pr_batches: ['Bandes par an', 'Batches per year', 'Makundi kwa mwaka'],
  b_pr_year: ['Bénéfice par an (estimation)', 'Profit per year (estimate)', 'Faida kwa mwaka (makadirio)'],
  b_pr_startup: ['Argent nécessaire pour commencer', 'Money needed to start', 'Pesa zinazohitajika kuanza'],
  b_pr_feed_share: ['Part de l’aliment dans les coûts', 'Feed share of costs', 'Sehemu ya chakula katika gharama'],
  b_pr_space: ['Surface au sol ≈ {m2} m² (≈ 10 oiseaux par m² à la fin, poulailler ouvert).', 'Floor space ≈ {m2} m² (≈ 10 birds per m² at the end, open-sided house).', 'Nafasi ya sakafu ≈ m² {m2} (≈ kuku 10 kwa m² mwishoni, banda la wazi).'],
  b_pr_note: ['Calcul simplifié : aliment = oiseaux vendus × poids × indice de consommation. Tous les prix par défaut sont des estimations : mettez les vôtres.', 'Simplified: feed = birds sold × weight × feed conversion. All default prices are estimates: put in your own.', 'Hesabu rahisi: chakula = kuku watakaouzwa × uzito × ubadilishaji wa chakula. Bei zote za mwanzo ni makadirio: weka zako.']
});

/* ---------- broiler reference data ---------- */
var FT_ICONS = { layer: '🥚', broiler: '🍗', both: '🥚🍗' };
REF.bFeedTypes = ['b_starter', 'b_grower', 'b_finisher', 'ingredient'];
/* feed phases by age in days (common Cobb/Ross practice; the feed seller's own labels may differ) */
REF.bPhase = { starter: 12, grower: 28 };   // Cobb 2022: starter 0–12 d, grower 13–28 d, then finisher
/* Growth guide: [age in days, body weight g, cumulative feed g per bird]. Approximate as-hatched values
   = average of Cobb 500 (2022 supplement) and Ross 308 (2022 objectives) to day 42; days 49–56 extended (estimate).
   Ideal conditions: small African farms usually sell at about 2 kg (Tanzania survey, 2024). */
REF.bCurve = [[0, 42, 0], [7, 208, 173], [14, 552, 562], [21, 1064, 1238], [28, 1700, 2205], [35, 2408, 3423], [42, 3138, 4843], [49, 3800, 6400], [56, 4400, 8000]];
REF.bBreeds = [
  { key: 'cobb', name: 'Cobb 500', curve: true, days: 42 },
  { key: 'ross', name: 'Ross 308', curve: true, days: 42 },
  { key: 'improved', name: { fr: 'Race améliorée (Sasso, Kuroiler, Kenbro…)', en: 'Improved breed (Sasso, Kuroiler, Kenbro…)', sw: 'Mbegu iliyoboreshwa (Sasso, Kuroiler, Kenbro…)' }, curve: false, days: 77 },
  { key: 'other', name: { fr: 'Autre / je ne sais pas', en: 'Other / not sure', sw: 'Nyingine / sijui' }, curve: false, days: 42 }
];
/* EXAMPLE broiler vaccination plan (confirm with a local vet: the right days depend on the chicks' maternal immunity and local disease) */
REF.bVaccines = [
  { key: 'b_nd1', day: 7, method: 'eye', name: { fr: 'Newcastle + Bronchite (HB1 / Ma5)', en: 'Newcastle + Bronchitis (HB1 / Ma5)', sw: 'Newcastle + Bronchitis (HB1 / Ma5)' } },
  { key: 'b_ibd1', day: 14, method: 'water', name: { fr: 'Gumboro 1', en: 'Gumboro 1', sw: 'Gumboro 1' } },
  { key: 'b_nd2', day: 21, method: 'water', name: { fr: 'Newcastle (La Sota) rappel', en: 'Newcastle (La Sota) booster', sw: 'Newcastle (La Sota) nyongeza' } },
  { key: 'b_ibd2', day: 24, method: 'water', name: { fr: 'Gumboro 2', en: 'Gumboro 2', sw: 'Gumboro 2' } }
];
REF.bSaleItems = ['broilers', 'manure', 'other'];
REF.bPriceItems = ['b_live_bird', 'b_live_kg', 'b_dressed_kg', 'b_doc', 'feed_b_starter', 'feed_b_grower', 'feed_b_finisher', 'maize', 'soya'];
REF.bTasks = [
  { key: 'b_heat', mode: 'broiler', freq: 'daily', icon: '🔥', title: { fr: 'Poussins : vérifier la chaleur matin, soir et nuit (2–3 premières semaines)', en: 'Chicks: check the heat morning, evening and night (first 2–3 weeks)', sw: 'Vifaranga: angalia joto asubuhi, jioni na usiku (wiki 2–3 za kwanza)' } },
  { key: 'b_record', mode: 'broiler', freq: 'daily', icon: '📱', title: { fr: 'Noter l’aliment donné et les morts dans l’application', en: 'Record feed given and deaths in the app', sw: 'Andika chakula kilichotolewa na vifo kwenye programu' } },
  { key: 'b_weigh', mode: 'broiler', freq: 'weekly', icon: '⚖️', title: { fr: 'Peser 10 poulets et noter la pesée', en: 'Weigh 10 chickens and record it', sw: 'Pima kuku 10 na uandike' } },
  { key: 'b_buyers', mode: 'broiler', freq: 'weekly', icon: '📞', title: { fr: 'Appeler les clients pour la prochaine vente', en: 'Call customers for the next sale', sw: 'Piga simu wateja kwa mauzo yajayo' } },
  { key: 'b_next', mode: 'broiler', freq: 'monthly', icon: '🐣', title: { fr: 'Commander les poussins de la prochaine bande (3 semaines avant)', en: 'Order chicks for the next batch (3 weeks ahead)', sw: 'Agiza vifaranga wa kundi lijalo (wiki 3 kabla)' } }
];
/* layer-only tasks (the others are shared) */
['collect', 'record', 'weigh', 'deepclean'].forEach(function (k) { var x = REF.tasks.find(function (r) { return r.key === k; }); if (x) x.mode = 'layer'; });
/* quick-help pages: layer-only ones, and the module to open from the meat side */
['stopped', 'eggeating', 'shells'].forEach(function (k) { var x = REF.help.find(function (r) { return r.id === k; }); if (x) x.mode = 'layer'; });
var B_HELP_MOD = { deaths: 107, blood: 107, breathing: 107, chicks: 105, pecking: 104, mould: 106, heat: 104 };
REF.help.push(
  { id: 'b_slow', mode: 'broiler', icon: '🐢', module: 108, title: { fr: 'Mes poulets grandissent lentement', en: 'My chickens are growing slowly', sw: 'Kuku wangu wanakua polepole' } },
  { id: 'b_legs', mode: 'broiler', icon: '🦵', module: 107, title: { fr: 'Poulets qui boitent ou restent couchés', en: 'Chickens limping or lying down', sw: 'Kuku wanachechemea au wanalala tu' } },
  { id: 'b_sudden', mode: 'broiler', icon: '💥', module: 107, title: { fr: 'De gros poulets meurent d’un coup', en: 'Big chickens dying suddenly', sw: 'Kuku wakubwa wanakufa ghafla' } }
);
REF.bModules = [
  { id: 101, icon: '🌱', title: { fr: 'Introduction : les poulets de chair, c’est pour moi ?', en: 'Introduction: are meat chickens for me?', sw: 'Utangulizi: kuku wa nyama ni kwa ajili yangu?' } },
  { id: 102, icon: '📋', title: { fr: 'Planifier une bande et son budget', en: 'Planning a batch and its budget', sw: 'Kupanga kundi na bajeti yake' } },
  { id: 103, icon: '🐣', title: { fr: 'Acheter de bons poussins', en: 'Buying good chicks', sw: 'Kununua vifaranga wazuri' } },
  { id: 104, icon: '🏠', title: { fr: 'Poulailler, espace et matériel', en: 'House, space and equipment', sw: 'Banda, nafasi na vifaa' } },
  { id: 105, icon: '🔥', title: { fr: 'Le démarrage : les 14 premiers jours', en: 'Brooding: the first 14 days', sw: 'Kulea vifaranga: siku 14 za kwanza' } },
  { id: 106, icon: '🌽', title: { fr: 'Aliment et eau', en: 'Feed and water', sw: 'Chakula na maji' } },
  { id: 107, icon: '🛡️', title: { fr: 'Santé : biosécurité, vaccins, maladies', en: 'Health: biosecurity, vaccines, diseases', sw: 'Afya: kinga, chanjo, magonjwa' } },
  { id: 108, icon: '⚖️', title: { fr: 'Peser et savoir quand vendre', en: 'Weighing and knowing when to sell', sw: 'Kupima na kujua wakati wa kuuza' } },
  { id: 109, icon: '🔪', title: { fr: 'Abattage propre', en: 'Clean slaughter', sw: 'Kuchinja kwa usafi' } },
  { id: 110, icon: '🛒', title: { fr: 'Vendre et trouver des clients', en: 'Selling and finding customers', sw: 'Kuuza na kupata wateja' } },
  { id: 111, icon: '📒', title: { fr: 'Registres et argent par bande', en: 'Records and money per batch', sw: 'Kumbukumbu na pesa kwa kundi' } },
  { id: 112, icon: '🔁', title: { fr: 'Entre deux bandes et agrandir', en: 'Between batches and growing', sw: 'Kati ya makundi na kukua' } }
];

/* ---------- competitors on the meat side ---------- */
(function (W) { Object.keys(W).forEach(function (k) { STR.fr[k] = W[k][0]; STR.en[k] = W[k][1]; STR.sw[k] = W[k][2]; }); })({
  b_ck_farm: ['Ferme de poulets locale', 'Local chicken farm', 'Shamba la kuku la hapa'],
  b_ck_import: ['Poulet importé (vivant ou congelé)', 'Imported chicken (live or frozen)', 'Kuku kutoka nje (hai au wa barafu)'],
  b_ck_backyard: ['Poulets de village', 'Village chickens', 'Kuku wa kienyeji'],
  b_ck_trader: ['Revendeur / boucherie', 'Reseller / butcher', 'Mchuuzi / bucha'],
  b_comp_seed_intro: ['Nos recherches (nov. 2026) n’ont trouvé aucune ferme de poulets de chair nommée à Bukavu, ni de prix local. Elles ont trouvé 4 types de concurrents : les poulets vivants du Rwanda, le poulet congelé importé, les poulets de village et les petites fermes de Bukavu. Ajoutez-les, puis complétez ce que vous voyez au marché.', 'Our research (Nov 2026) found no named meat-chicken farm in Bukavu and no local price. It found 4 types of competitors: live chickens from Rwanda, imported frozen chicken, village chickens and small Bukavu farms. Add them, then fill in what you see at the market.', 'Utafiti wetu (Nov 2026) haukupata shamba la kuku wa nyama lenye jina Bukavu, wala bei ya hapa. Ulipata aina 4 za washindani: kuku hai kutoka Rwanda, kuku wa barafu kutoka nje, kuku wa kienyeji na mashamba madogo ya Bukavu. Waongeze, kisha jaza unachoona sokoni.'],
  b_comp_seed_btn: ['Ajouter les 4 types de concurrents', 'Add the 4 types of competitors', 'Ongeza aina 4 za washindani'],
  comp_for: ['Concurrent pour', 'Competitor for', 'Mshindani wa'],
  comp_unit: ['Leur prix est par', 'Their price is per', 'Bei yao ni kwa'],
  comp_products: ['Ce qu’ils vendent', 'What they sell', 'Wanauza nini'],
  comp_strong: ['Leurs points forts', 'Their strong points', 'Nguvu zao'],
  comp_weak: ['Leurs points faibles (votre chance)', 'Their weak points (your chance)', 'Udhaifu wao (nafasi yako)'],
  comp_price_date: ['Date où vous avez vu ce prix', 'Date you saw this price', 'Tarehe uliyoona bei hii'],
  comp_history: ['Prix vus avant', 'Prices seen before', 'Bei zilizoonekana zamani'],
  comp_edit: ['Modifier tout', 'Edit everything', 'Badilisha yote'],
  comp_edit_hint: ['Vous avez appris quelque chose de nouveau ? Changez n’importe quelle information. L’ancien prix reste dans l’historique.', 'Learned something new? Change any detail. The old price stays in the history.', 'Umejifunza jambo jipya? Badilisha taarifa yoyote. Bei ya zamani inabaki kwenye historia.'],
  u_per_tray: ['plateau', 'tray', 'trei'],
  u_per_bird: ['poulet', 'chicken', 'kuku'],
  u_per_kg: ['kg', 'kg', 'kg'],
  b_comp_birds_short: ['poulets par bande', 'chickens per batch', 'kuku kwa kundi'],
  comp_none_b: ['Aucun concurrent noté. Ajoutez les fermes, les vendeurs du Rwanda, le poulet congelé et les poulets de village que vous voyez.', 'No competitor recorded. Add the farms, Rwandan sellers, frozen chicken and village chickens you see.', 'Hakuna mshindani aliyeandikwa. Ongeza mashamba, wauzaji wa Rwanda, kuku wa barafu na kuku wa kienyeji unaowaona.']
});
REF.bCompSeeds = [
  { seed: 'b_rwanda', kind: 'import', priceUnit: 'bird', place: 'Rusizi → Bukavu',
    name: { fr: 'Poulets vivants du Rwanda', en: 'Live chickens from Rwanda', sw: 'Kuku hai kutoka Rwanda' },
    products: { fr: 'Poulets de chair vivants', en: 'Live meat chickens', sw: 'Kuku wa nyama hai' },
    notes: { fr: 'FAO : des éleveurs rwandais vendent leurs poulets aux marchés de Goma, Bukavu, Bujumbura et Uvira, ou dans leurs propres points de vente. Au Rwanda en 2025, le poulet se vendait 2 500–2 800 RWF/kg à la ferme, sous leur coût (3 200–3 500 RWF/kg) : ils peuvent être moins chers. Quand la frontière ferme (2025, Ebola en mai 2026, nouvelles mesures en oct. 2026), ils manquent : c’est votre chance.',
      en: 'FAO: some Rwandan farmers sell their chickens in the markets of Goma, Bukavu, Bujumbura and Uvira, or in their own shops. In Rwanda in 2025, chicken sold at RWF 2,500–2,800/kg at the farm, below their cost (RWF 3,200–3,500/kg): they can be cheaper. When the border closes (2025, Ebola in May 2026, new measures in Oct 2026), they are missing: that is your chance.',
      sw: 'FAO: baadhi ya wafugaji wa Rwanda wanauza kuku wao katika masoko ya Goma, Bukavu, Bujumbura na Uvira, au katika maduka yao. Rwanda mwaka 2025, kuku aliuzwa RWF 2 500–2 800/kg shambani, chini ya gharama yao (RWF 3 200–3 500/kg): wanaweza kuwa rahisi. Mpaka ukifungwa (2025, Ebola Mei 2026, hatua mpya Okt 2026), hawapo: hiyo ndiyo nafasi yako.' },
    strong: { fr: 'Gros volumes, prix bas', en: 'Large volumes, low prices', sw: 'Idadi kubwa, bei ndogo' },
    weak: { fr: 'Dépendent de la frontière ; long transport', en: 'Depend on the border; long transport', sw: 'Wanategemea mpaka; usafiri mrefu' } },
  { seed: 'b_frozen', kind: 'import', priceUnit: 'kg', place: 'Bukavu (chambres froides, boutiques)',
    name: { fr: 'Poulet congelé importé', en: 'Imported frozen chicken', sw: 'Kuku wa barafu kutoka nje' },
    products: { fr: 'Cuisses congelées en cartons de 10 kg', en: 'Frozen legs in 10 kg cartons', sw: 'Mapaja ya barafu katika katoni za kg 10' },
    notes: { fr: 'Aucun prix trouvé pour Bukavu. Repère à Kinshasa (ACP, oct. 2026) : carton de 10 kg de cuisses passé de 56 000 à 64 000 FC (≈ 6 400 FC/kg). Notez le prix que vous voyez à Bukavu.',
      en: 'No price found for Bukavu. Kinshasa reference (ACP, Oct 2026): a 10 kg carton of legs went from 56,000 to 64,000 FC (≈ 6,400 FC/kg). Record the price you see in Bukavu.',
      sw: 'Hakuna bei iliyopatikana kwa Bukavu. Kipimo cha Kinshasa (ACP, Okt 2026): katoni ya kg 10 ya mapaja ilipanda kutoka FC 56 000 hadi FC 64 000 (≈ FC 6 400/kg). Andika bei unayoona Bukavu.' },
    strong: { fr: 'Souvent moins cher au kg, toujours disponible', en: 'Often cheaper per kg, always available', sw: 'Mara nyingi rahisi kwa kg, unapatikana kila wakati' },
    weak: { fr: 'Pas frais, pas entier ; coupures de courant = risque', en: 'Not fresh, not whole; power cuts = risk', sw: 'Si mbichi, si mzima; kukatika kwa umeme = hatari' } },
  { seed: 'b_village', kind: 'backyard', priceUnit: 'bird', place: 'Kabare, Walungu, villages',
    name: { fr: 'Poulets de village', en: 'Village chickens', sw: 'Kuku wa kienyeji' },
    products: { fr: 'Poulets locaux vivants, à l’unité', en: 'Live local chickens, one by one', sw: 'Kuku wa kienyeji hai, mmoja mmoja' },
    notes: { fr: 'Poulets locaux qui grandissent lentement, vendus vivants. Souvent plus chers par poulet et appréciés pour le goût et les fêtes. Ce ne sont pas tout à fait les mêmes clients. Notez leur prix au marché.',
      en: 'Slow-growing local chickens, sold live. Often dearer per bird and liked for taste and festivities. Not quite the same customers. Record their price at the market.',
      sw: 'Kuku wa kienyeji wanaokua polepole, wanauzwa hai. Mara nyingi bei ghali kwa kuku na wanapendwa kwa ladha na sherehe. Si wateja wale wale kabisa. Andika bei yao sokoni.' },
    strong: { fr: 'Goût apprécié, prix élevé', en: 'Taste people like, high price', sw: 'Ladha inayopendwa, bei ya juu' },
    weak: { fr: 'Peu nombreux, petits, poids irrégulier', en: 'Few, small, uneven weight', sw: 'Wachache, wadogo, uzito haulingani' } },
  { seed: 'b_city', kind: 'farm', priceUnit: 'bird', place: 'Bukavu : Ibanda, Kadutu, Bagira',
    name: { fr: 'Petites fermes de Bukavu', en: 'Small Bukavu farms', sw: 'Mashamba madogo ya Bukavu' },
    products: { fr: 'Poulets de chair et races améliorées', en: 'Broilers and improved breeds', sw: 'Kuku wa nyama na mbegu zilizoboreshwa' },
    notes: { fr: 'Enquête 2026 (60 éleveurs de Bukavu) : 73 % élèvent des races améliorées, la viande est le produit le plus demandé (50 %), presque tous achètent l’aliment importé, 82 % sans formation. Allez voir leurs prix et leurs poulets au marché.',
      en: '2026 survey (60 Bukavu farmers): 73% keep improved breeds, meat is the most wanted product (50%), almost all buy imported feed, 82% have no training. Go and see their prices and birds at the market.',
      sw: 'Utafiti wa 2026 (wafugaji 60 wa Bukavu): 73% wanafuga mbegu zilizoboreshwa, nyama ndiyo bidhaa inayotafutwa zaidi (50%), karibu wote wananunua chakula cha nje, 82% hawana mafunzo. Nenda uone bei zao na kuku wao sokoni.' },
    strong: { fr: 'Proches des clients', en: 'Close to customers', sw: 'Karibu na wateja' },
    weak: { fr: 'Peu formés, mêmes problèmes d’aliment importé', en: 'Little training, same imported-feed problems', sw: 'Mafunzo kidogo, matatizo yale yale ya chakula cha nje' } }
];
