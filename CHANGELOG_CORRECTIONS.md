# Corrections effectuées pendant la migration

Le sens des règles, les chiffres (cœurs, durées, cooldowns, utilisations) et les noms de rôles n'ont pas été modifiés. Les passages douteux sont listés dans `A_VERIFIER.md`.

## Orthographe et grammaire

- Fautes d'orthographe : *uttilisation / uttilisations* → utilisation(s), *éclaire* → éclair, *abiliter* → capacités, *coéquipier* → coéquipiers, *coter* → côté, *tète* → tête, *mourrir* → mourir, *guerrit* → guéri.
- Accords et conjugaisons : *a* → à, *ca* → sa, *il se fera téléporter* → il est téléporté, *tué* → tuer, *pourras* → peut.
- Pluriels : *tous les joueur*, *les personne*, *tout les* → tous les.
- Mots-clés Minecraft harmonisés : Tranchant IV, Force I, Résistance I, Vitesse II (chiffres romains), « Cooldown » conservé.
- Noms propres : *Damian Dhark* → Damien Darhk, *Odd Della Robia* → Odd Della Robbia, *Légions of Doom* → Legion of Doom, *Martian Man hunter* → Martian Man Hunter.

## Typographie française

- Espaces avant « : » et « % » (« 50 % », « 100 % »).
- Majuscule en début de phrase, points finaux, apostrophes droites.
- Chiffres et unités cohérents (« 1 minute », « 2 minutes », « 10 blocs »).

## Corrections factuelles — vérification croisée avec le code du plugin DC UHC

Chaque page de rôle DC UHC a été comparée au code source réel du plugin (`fr.dcuhc`, projet IntelliJ). Corrections appliquées :

- **Captain Cold** : la régénération d'énergie est en fait passive et automatique (code : aucune condition de mouvement ni de hauteur), contrairement à ce que disait la doc.
- **Reverse Flash** : cooldown de l'Énergie Négative corrigé de « 30 minutes » à **30 secondes** (constante du code : `ENERGY_COOLDOWN_SECONDS = 30`).
- **Dark Archer** : il reçoit le pseudo **et** les coordonnées d'Arrow (pas un choix entre les deux).
- **Hive Soldier** / **League of Assassins** : suppression d'un pouvoir inventé (« connaît le pseudo » d'un autre rôle) absent du code ; le jeu annonce explicitement qu'ils n'ont aucune capacité spéciale.
- **explications.md** : la liste des camps ne citait que 3 camps en oubliant les **Neutres**, et confondait « League des Assassins » (un rôle du camp Legion of Doom) avec le nom du camp lui-même. Corrigé pour les 4 vrais camps (`Camp.java` : Justice League, Villains, Legion of Doom, Neutres).
- **Deathstroke** : le mode Offensive du katana n'a pas de limite de durée dans le code (simple bascule) ; suppression de la mention « pendant 5 minutes ».
- **Frost (Méchant)** : pouvoirs entièrement réécrits — ce rôle n'a **aucun** lien avec Frost (Gentil) dans le code (kit totalement différent : gel/immobilisation en zone, vision de la vie des joueurs, Force I permanente), contrairement à ce que disait la doc d'origine.
- **Lex Luthor** : les informations (rôles des Gentils + vie de tous) sont envoyées par message de chat via `/dcuhc luthorinfo`, pas affichées au-dessus de la tête des joueurs.
- **Ra's al Ghul** : son arme est une épée en diamant simple, pas une épée Tranchant IV (contrairement à Prometheus qui a bien cet enchantement).
- **Zoom** : commande corrigée de `/dc steal` à `/dcuhc steal` ; tableau des paliers de maladie refait d'après le code exact (20 %, 30 %, 40 %, 50 %, 80 %, 90 % — les paliers 10 % et 100 % de la doc d'origine n'existaient pas dans le code).

Les doutes qui restaient ambigus même après lecture du code (comportement du plugin potentiellement incomplet ou volontairement limité) sont listés dans `A_VERIFIER.md`, section « vérification croisée avec le code ».

## Corrections factuelles — Code Lyoko UHC (vérification croisée avec le code du plugin)

Les 31 pages du mode Code Lyoko UHC ont été comparées au code source réel (`fr.dcuhc.codelyoko`). Une seule correction factuelle nécessaire :

- **William Dunbar** : la section « Devenir XANA » décrivait un chemin simplifié et inexact (« choisir Solo puis tuer Jérémie »). Le code montre 3 choix distincts (XANA / Lyoko Guerrier / Solo) : seul le choix explicite du bouton **XANA** permet réellement de basculer après avoir tué le Jérémie **de sa propre équipe** ; le choix Solo ne mène jamais à XANA même en tuant Jérémie. Reformulé en conséquence.

Tout le reste (Aelita, Jérémie, Odd, Ulrich, Yumi, les 4 objets spéciaux, les 12 monstres XANA) correspondait déjà exactement au code — aucune autre correction nécessaire. Les points non tranchables depuis le code (mécaniques de Tour/Skidbladnir/Vide Numérique introuvables, formulation des probabilités XANA, timing de distribution des rôles) sont listés dans `A_VERIFIER.md`.

## Mise en forme

- Chaque page a un en-tête (`title`, `description`).
- Pouvoirs structurés avec des titres, listes à puces et **tableaux** (modes d'Arrow, de Deathstroke, de Damien Darhk, de Captain Cold, maladie de Zoom, progression de Vandal Savage, statistiques de Yumi).
- Badge de camp coloré en haut de chaque rôle.
- Encadrés GitBook convertis : `hint info/warning/danger/success` → `::: info / warning / danger / tip`.
- Couleurs `<mark>` GitBook remplacées par du gras ou par les badges de camp.
- Liens internes `/pages/…` convertis en liens VitePress, images `/files/…` converties en adresses directes.
- Sections *Spécial* et *Items* : pages d'accueil créées.
- Pages d'accueil de camp avec grille de rôles cliquable.
