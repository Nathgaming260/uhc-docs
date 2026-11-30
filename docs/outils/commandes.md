---
title: Fonctionnalités et commandes
description: Référence complète de toutes les commandes du plugin.
---

# 🧰 Fonctionnalités et commandes

Liste complète des commandes disponibles sur le serveur, organisée par catégorie. Les commandes marquées d'une permission (ex. `dcuhc.admin`) sont réservées au staff.

::: tip
En jeu, tape `/dc command` pour afficher cette liste directement dans le chat.
:::

## 🛠️ Partie et administration

::: warning Staff uniquement
Sauf mention contraire, ces commandes nécessitent les droits d'administration.
:::

| Commande | Description |
|---|---|
| `/dc phase <lobby\|episode\|end>` | Change la phase de la partie |
| `/dc start [confirm\|cancel]` | Lance le compte à rebours de départ (confirmation requise), le confirme ou l'annule |
| `/dc gamestop` | Arrête la partie : tout le monde retourne au lobby et une nouvelle carte est générée |
| `/dc pvp <on\|off>` | Active/désactive le PvP (déclenche taupes et rôles) |
| `/dc revive <joueur>` | Mode DC UHC : ressuscite un joueur mort pendant sa fenêtre de résurrection |
| `/revive <joueur>` | UHC normal, Taupe Gun, Switch the Patrick : ressuscite un joueur mort |
| `/finalheal` | Soigne tous les joueurs en jeu à 100 % |
| `/dc role <joueur> <role>` | Attribue un rôle DC UHC à un joueur |
| `/dc host <nom>` | Définit le host affiché sur le scoreboard |
| `/sethost` | Te déclare host et te donne les outils de config |
| `/dc cohost remove <pseudo>` | Retire le statut de co-host d'un joueur |
| `/dc mode <nom>` | Définit le nom du mode de jeu affiché sur le scoreboard |
| `/dc gamemode <list\|enable\|disable> [mode]` | Gère les modes de jeu (un seul actif à la fois) |
| `/dc border <taille>` | Change la taille de la bordure |
| `/dc team <assign\|reveal\|info>` | Gère les équipes (assignation, révélation Mystery Team) |
| `/dc chooseteam` | Ouvre le menu de sélection manuelle d'équipe (mode Équipe) |
| `/dc setgroup <numéro>` | Définit ton groupe, affiché sur le scoreboard |
| `/dc config <get\|set> <clé> [valeur]` | Lit/modifie une valeur de la config |
| `/dc menu` | Ouvre le menu de configuration |
| `/dc scenariomenu` | Ouvre le menu des scénarios et des modes de jeu |
| `/dc guiitems` | Redonne les outils de config (Redstone/Coffre) |
| `/dc starterinventory` | Édite l'inventaire de départ (1er appel : édition en créatif, 2e appel : sauvegarde) |
| `/dc scenario <list\|enabled\|enable\|disable\|info> [nom]` | Gère les scénarios |
| `/dc preview <start\|end>` | Démarre/arrête la prévisualisation du monde |
| `/dc pregen` | Lance la pré-génération du monde |
| `/dc whitelist <add\|remove\|list> [joueur]` | Gère la whitelist |
| `/dc prewhitelist <add\|remove\|list> [joueur]` | Gère la pré-whitelist |
| `/dc setlobbyspawn` | Définit le point d'apparition du lobby à ta position |
| `/dc say <message>` | Diffuse une annonce à tout le monde |
| `/dc titre <texte>` | Change le titre du scoreboard (codes `&` autorisés) |
| `/dc ecall` | Chef d'équipe : appel d'urgence (scénario Emergency Call) |
| `/dc creativerush` | Lance le scénario Creative Rush (créatif temporaire) |
| `/dc command [catégorie\|page]` | Affiche la liste des commandes |

## 🚨 Modération

| Commande | Description |
|---|---|
| `/setmod <add\|remove> <pseudo>` | Désigne un modérateur de partie (spectateur au démarrage) |
| `/m <message>` | Chat privé des modérateurs |
| `/invsee <pseudo>` | Aperçu en lecture seule de l'inventaire d'un joueur |
| `/warning <pseudo> <raison>` | Avertit un joueur |
| `/freeze <pseudo>` | Immobilise un joueur pour inspection |
| `/unfreeze <pseudo>` | Libère un joueur gelé |
| `/ban <pseudo> <raison>` | Bannissement permanent |
| `/tempban <pseudo> <nombre> <minute\|jour\|semaine\|mois\|annee> <raison>` | Bannissement temporaire |
| `/unban <pseudo>` | Lève un bannissement |
| `/reports [clear]` | Liste ou efface les signalements |
| `/dm <on\|off>` | Active/désactive l'espionnage des messages privés |

## 🙋 Commandes joueur

Ouvertes à tout le monde.

| Commande | Description |
|---|---|
| `/msg <joueur> <message>` | Message privé (alias : `/tell`, `/w`, `/whisper`) |
| `/r <message>` | Répond au dernier message privé |
| `/report <joueur> <raison>` | Signale un joueur au staff |
| `/helpop <question>` | Demande de l'aide au staff |
| `/lobby` | Te téléporte au lobby |
| `/dc bp` | Ouvre le coffre d'équipe (scénario Team Inventory) |

## 🕵️ Taupe Gun

| Commande | Description |
|---|---|
| `/dc molehelp` | Aide sur le mode Taupe Gun |
| `/dc moles` | Liste les taupes actuelles *(staff)* |
| `/dc molepreview` | Aperçu du message de taupe, sans désigner personne *(staff)* |
| `/claim` | La taupe reçoit son kit |
| `/t <message>` | Chat privé entre taupes |
| `/reveal` | La taupe se révèle volontairement |
| `/sreveal` | La Super Taupe se révèle volontairement |

Voir aussi la page dédiée : [Taupe Gun](/taupe-gun/).

## 🌐 Code Lyoko UHC

| Commande | Description |
|---|---|
| `/william choose <xana\|guerrier\|solo>` | William choisit son camp |
| `/xana reveal` | William se révèle publiquement comme XANA |
| `/x <message>` | Chat privé du camp XANA |
| `/cl` | Affiche les commandes Code Lyoko |
| `/cl scan <joueur>` | Jérémie : scanne un joueur et révèle son camp |
| `/cl xanacoords` | Jérémie : coordonnées des membres XANA déjà repérés par un scan |
| `/cl regenteam` | Jérémie : régénère toute la vie de ses coéquipiers |
| `/cl clone <pseudo>` | Clone Polymorphe : te transforme 5 minutes en un membre de XANA |
| `/cl meduserevive <pseudo>` | Méduse : ressuscite un membre de XANA mort |
| `/cl infect <pseudo>` | Méduse : commence à infecter un joueur mort |
| `/cl overboard <pseudo>` | Odd : téléporte toute l'équipe auprès d'un coéquipier |

## 🗺️ Secteurs Code Lyoko (carte)

::: warning Staff uniquement
:::

| Commande | Description |
|---|---|
| `/cl lyokosector <foret\|desert\|montagne\|banquise>` | Te téléporte sur une plateforme du secteur |
| `/cl pastesector <secteur> <fichier.schematic>` | Colle un schematic dans un secteur |
| `/cl registersector <secteur> <fichier.schematic>` | Enregistre la zone d'un secteur déjà collé |
| `/cl fixbanquiseice <fichier.schematic>` | Remplace les briques par de la glace compactée sur la Banquise |

## 🦸 Capacités des rôles DC UHC (`/dcuhc`)

Accessible à tout le monde pendant une partie DC UHC en cours (admins en tout temps). Tape `/dcuhc` seul pour voir la liste en jeu.

### Arrow / archers
| Commande | Description |
|---|---|
| `/dcuhc spectre` | Mode spectre (invisibilité) |
| `/dcuhc laser` | Tire un laser |
| `/dcuhc sacrifice` | Sacrifice (capacité ultime) |

### Famille Flash (Flash, Zoom, Savitar, Godspeed, Reverse Flash)
| Commande | Description |
|---|---|
| `/dcuhc speed` | Active la vitesse |
| `/dcuhc lightning` | Lance un éclair *(Flash/Zoom)* |
| `/dcuhc slow` | Champ de ralentissement *(Flash/Zoom)* |
| `/dcuhc steal` | Vole une capacité/apparence *(Zoom/Martian Manhunter)* |
| `/dcuhc energienegative` | Énergie négative *(Reverse Flash)* |
| `/dcuhc traquer` | Active/désactive le tracking *(Savitar)* |
| `/dcuhc lame <joueur>` | Lame ciblée *(Savitar)* |
| `/dcuhc armuresavitar` | Active l'armure *(Savitar)* |
| `/dcuhc clone` | Invoque un clone *(Godspeed)* |
| `/dcuhc chronoscible <joueur>` | Cible un joueur *(Chronos)* |
| `/dcuhc chronoslaser` | Tire un laser *(Chronos)* |

### Kryptoniens / Frost (Gentil)
| Commande | Description |
|---|---|
| `/dcuhc activer` | Active les pouvoirs kryptoniens *(Super Man/Super Girl)* |
| `/dcuhc voler` | Vol *(Super Man/Super Girl)* |
| `/dcuhc glace` | Souffle de glace *(Kryptonien/Frost Gentil)* |
| `/dcuhc vx` | Capacité VX *(Frost Gentil)* |
| `/dcuhc vent` | Souffle *(Super Man/Super Girl)* |
| `/dcuhc armurenoire` | Active l'armure noire *(Super Man)* |

### Bat-Family
| Commande | Description |
|---|---|
| `/dcuhc batarang` | Lance un batarang |
| `/dcuhc grapnel` | Grapin |
| `/dcuhc remotehack <joueur>` | Piratage à distance *(Bat Woman)* |
| `/dcuhc batclaw <joueur>` | Griffe |
| `/dcuhc detective <joueur>` | Mode détective sur un joueur *(Batman)* |
| `/dcuhc oeil <joueur>` | Aveugle un joueur *(Batman)* |

### Felicity / Citizen Steel
| Commande | Description |
|---|---|
| `/dcuhc hack <joueur>` | Démarre un piratage |
| `/dcuhc hackinfo` | Infos de piratage |
| `/dcuhc hackeffets` | Effets actifs |
| `/dcuhc hackinventaire` | Voit un inventaire piraté |
| `/dcuhc hackrole` | Révèle un rôle piraté |
| `/dcuhc armurefer` | Active/désactive l'armure *(Citizen Steel)* |

### Villains
| Commande | Description |
|---|---|
| `/dcuhc broadcast <message>` | Diffuse un message *(Clifford deVoe)* |
| `/dcuhc voirinventaire <joueur>` | Voit un inventaire *(Clifford deVoe)* |
| `/dcuhc voirrole <joueur>` | Voit un rôle *(Clifford deVoe)* |
| `/dcuhc regen` | Régénère son équipe *(Clifford deVoe)* |
| `/dcuhc listevillains` | Liste les Villains *(Clifford deVoe)* |
| `/dcuhc acceptcorrupt` | Accepte la corruption *(Ricardo Diaz)* |
| `/dcuhc mirakuru` | Injecte le Mirakuru *(Ricardo Diaz)* |
| `/dcuhc modekatana` | Change de mode de combat *(Deathstroke)* |
| `/dcuhc lancer` | Lance son épée *(Deathstroke)* |
| `/dcuhc geler` | Gèle les joueurs proches *(Frost Méchant)* |
| `/dcuhc voirvies` | Voit les vies des joueurs *(Frost Méchant)* |
| `/dcuhc bague` | Active la Bague *(Ra's al Ghul)* |
| `/dcuhc leguebague <joueur>` | Lègue la Bague *(Ra's al Ghul)* |
| `/dcuhc luthorinfo` | Informations *(Lex Luthor)* |
| `/dcuhc idolemode` | Change le mode d'idole *(Damien Darhk)* |
| `/dcuhc idole` | Utilise l'idole *(Damien Darhk)* |
| `/dcuhc coldmode` | Change le mode du Cold Gun *(Captain Cold)* |
| `/dcuhc coldgun` | Tire le Cold Gun *(Captain Cold)* |
| `/dcuhc antimonitorlaser` | Tire un laser *(Anti-Monitor)* |
| `/dcuhc antimatterunivers` | Active l'univers antimatière *(Anti-Monitor)* |
| `/dcuhc antimatterwave` | Onde antimatière *(Anti-Monitor)* |
| `/dcuhc voircoords` | Voit les coordonnées des joueurs *(Anti-Monitor)* |
| `/dcuhc destinee` | Utilise le Livre de la Destinée |

### Fire Storm / Black Lightning / Martian Manhunter
| Commande | Description |
|---|---|
| `/dcuhc formefeu` | Bascule la forme de feu *(Fire Storm)* |
| `/dcuhc boulefeu` | Boule de feu *(Fire Storm V1)* |
| `/dcuhc laserfeu` | Laser *(Fire Storm V1)* |
| `/dcuhc bruler` | Brûlure *(Fire Storm V2)* |
| `/dcuhc cerclefeu` | Cercle de feu *(Fire Storm V2)* |
| `/dcuhc lightningitem` | Objet éclair *(Black Lightning)* |
| `/dcuhc lightningbolt` | Éclair *(Black Lightning)* |
| `/dcuhc vision <joueur>` | Vision à travers les murs *(Martian Manhunter)* |
