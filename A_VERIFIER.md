# À vérifier avant publication

Passages ambigus ou incohérents trouvés dans les GitBook d'origine. Je ne les ai **pas** tranchés : le sens des règles est resté celui du texte d'origine.

## DC UHC

1. **Nombre de camps incohérent.** La page *Explications* parle de trois camps (Justice League, Villains, « League des Assassins »). La page *Rôles* annonçait « 3 camps » mais en listait quatre : Justice League, Villains, Legion of Doom, Neutres. J'ai écrit « plusieurs camps » sur *Rôles* et laissé *Explications* tel quel. À harmoniser.
2. **Bague** : la section *Craft* était vide. La recette est à renseigner (`roles/items/bague.md`).
3. **Zoom** : le tableau de la maladie saute les paliers 60 % et 70 %. Est-ce voulu ?
4. **Clifford deVoe** : « régénérer ses coéquipiers de 3 cœurs, Cooldown 10 minutes ». Le cooldown s'applique-t-il à cette régénération seule ou à tous ses pouvoirs ?
5. **Chronos** : parmi les lots, « Vitesse » est cité sans niveau (I, II ?).
6. **Flash** et **Felicity** réagissent à la mort d'Arrow (Flash : Faiblesse ; Felicity : mode Overdrive). Confirmer que c'est bien le comportement voulu.
7. **Commande `/dc armure noir`** (Super Man) : écrite « noir » dans le jeu, alors que le titre dit « armure noire ». Commande conservée telle quelle.
8. **Captain Cold** : le rechargement du Cold Gun (« 1 barre / 2 s au-dessus de la couche 50 ») est conservé tel quel. À confirmer.
9. **Ricardo Diaz** : « Felicity la voit en tant que Gentil ». Le texte original disait « la » alors que Ricardo est masculin ailleurs. J'ai écrit « le ».
10. **Frost (Méchant)** : le lien d'origine vers *Frost Gentil* pointait en partie vers la page *Super Man*. Corrigé vers *Frost (Gentil)*.
11. **Hive Soldier** : « Damian Dhark » corrigé en **Damien Darhk** (nom du personnage).
12. **Titres de rôles** : « Armure noir » devient « Armure noire » dans le titre uniquement.

## Code Lyoko UHC

1. **Yumi Ishiyama** : règles complexes (XANA −7 cœurs, William −3, allié ou non-XANA : Yumi perd 7). Texte conservé fidèlement ; vérifier qu'il reflète bien le comportement du plugin.
2. **William Dunbar** : le GitBook décrit « Gentil, Solo ou XANA », mais seuls Gentil et Solo se choisissent. XANA s'obtient après avoir choisi Solo et tué Jérémie. Deux encadrés « pomme en or » en doublon ont été fusionnés.
3. **Nom « Odd Della Robbia »** : la liste de la page *Rôle* écrivait « Robia ». Harmonisé en « Robbia ».
4. **Krabes** : « pate de crabe » devient « patte de crabe », mais l'item s'appelle peut-être « pâte » dans le jeu.
5. **Liste XANA** : la page originale listait « Clone » et « Méduse polymorph » sur des liens croisés. Corrigé en **Clone Polymorphe** et **Méduse**.
6. **Page « Spécial » et « Items »** : dans GitBook c'étaient des groupes sans contenu. J'ai créé des pages d'accueil pour ces sections.
7. **Probabilités XANA** : résolu par vérification du code (voir section ci-dessous) — ce sont des **poids relatifs** dans un tirage unique (façon loup-garou), pas des probabilités indépendantes. Les chiffres sont corrects ; seule la formulation « % de chance » reste trompeuse sur les 12 pages de monstres.

## DC UHC — vérification croisée avec le code du plugin (nouveau)

Ces points ont été comparés directement au code source du plugin (`fr.dcuhc`). Les corrections factuelles ont déjà été appliquées (voir `CHANGELOG_CORRECTIONS.md`). Les points ci-dessous restent de vrais doutes, car le code lui-même est ambigu ou semble incomplet — à trancher par quelqu'un qui connaît l'intention de design réelle.

1. **Bat Women** : la doc dit qu'elle obtient Force et NoFall la nuit. Aucune trace de cette mécanique dans le code (`batwomen/`, `batman/`, ni ailleurs). Fonctionnalité oubliée côté plugin, ou à retirer de la doc ?
2. **Frost Gentil** : la doc dit que `/dc VX` est limité à 3 charges **et** 1 fois par épisode. Le code limite bien à 3 charges totales, mais ne pose jamais le cooldown « par épisode » (`CD_VX` vérifié mais jamais activé) : rien n'empêche actuellement d'utiliser les 3 charges dans le même épisode. Bug du plugin, ou restriction à retirer de la doc ?
3. **Anti-Monitor** : pendant l'Anti-Matter Universe, le code applique Force I + Vitesse I à **tous les joueurs en ligne**, pas seulement à Anti-Monitor comme le sous-entend la doc. Comportement voulu (désavantage/avantage partagé) ou erreur de doc ?
4. **Vandal Savage** : la doc dit qu'il a Résistance I + Force I avant son premier kill. Aucun effet de ce type trouvé dans le code à l'équipement du rôle (seul le Sceptre est donné). Omission du plugin, ou à retirer de la doc ?
5. **Livre de la Destinée** : la doc liste « enlever un pouvoir » comme capacité fonctionnelle. Dans le code, `removePower()` est un stub explicite (« Non implémenté ») — gap côté plugin, pas une erreur de doc en soi. À garder dans la doc en l'état (future fonctionnalité) ou à retirer tant que ce n'est pas codé ?
6. **Ra's al Ghul** : la doc dit qu'il peut léguer sa bague « à sa mort ». Le code (`RingManager.bequeath`, commande `/dcuhc leguebague`) n'impose aucune vérification de mort avant de léguer — utilisable à tout moment. Règle imposée hors-code (annoncée à l'oral en partie), ou formulation à corriger ?
7. **Ra's al Ghul** : l'encart « connaît le pseudo d'Arrow » n'a aucune trace dans le code — probablement une connaissance méta/narrative transmise hors-jeu (comme pour Ricardo Diaz/Felicity), signalé par précaution.
8. **Zoom** : le tableau des paliers de maladie a été entièrement revu d'après le code (`ZoomManager`/`ZoomState`) : seuls 20 %, 30 %, 40 %, 50 %, 80 % et 90 % existent réellement. Les paliers 10 % et 100 % cités dans la doc d'origine n'existent pas dans le code (le palier « 90 % » bloque déjà toute nouvelle activation de vitesse).

## Code Lyoko UHC — vérification croisée avec le code du plugin (nouveau)

1. **Monstres XANA (pourcentages)** : les 12 pages (`role/xana/*.md`) affichent chaque poids comme une « probabilité » (ex. « 70 % de chance d'obtenir ce rôle »). Le code (`XanaRole.java`) précise en commentaire que ce sont des **poids relatifs d'un tirage unique**, pas des probabilités indépendantes — d'où la somme > 100 %. Les chiffres sont exacts, seule la formulation est trompeuse. À reformuler en « poids » sur les 12 pages si tu veux lever l'ambiguïté (non fait, car c'est un choix de pédagogie, pas une erreur de valeur).
2. **Tour** (`special/tour.md`) : la mécanique décrite (capture en 2 minutes, 1 cœur permanent infligé à XANA, message aux XANA avec coordonnées) est introuvable dans le code fourni (`Territory.java`, `TerritoryArena.java`, `CodeLyokoManager.java` ne gèrent que la construction physique de la tour). Confirmé par un second grep global (« capture », « holdTower ») : rien. Soit cette logique vit dans un fichier non exploré, soit la mécanique a été retirée du plugin sans que la doc suive — à vérifier en jeu.
3. **Skidbladnir** (`special/skidbladnir.md`) : aucune occurrence de « Skid » dans tout le code (grep global). La mécanique du vaisseau n'est implémentée dans aucun fichier trouvé — probablement retirée du plugin ou jamais codée.
4. **Vide Numérique** (`special/vide-numerique.md`) : `VoidGenerator.java` ne fait que générer un monde vide (pas de logique de gameplay), et rien dans `CodeLyokoDeathListener.java` ou ailleurs ne gère l'immobilisation 10s + téléportation aléatoire décrite dans la doc. Même conclusion que pour la Tour et Skidbladnir.
5. **William Dunbar** : la doc disait « 1. choisir Solo ; 2. tuer Jérémie » pour devenir XANA. Le code montre en réalité 3 choix distincts à l'annonce (XANA / Lyoko Guerrier / Solo) ; seul le choix explicite du bouton **XANA** (apparence identique à Solo pour les autres joueurs) permet de basculer après avoir tué le Jérémie **de sa propre équipe** — un joueur ayant choisi Solo ne peut jamais devenir XANA. Corrigé dans la doc (voir CHANGELOG_CORRECTIONS.md).
6. **Distribution des rôles à 20 minutes** (`descriptions-code-lyoko-uhc.md`) : non vérifiable avec les fichiers consultés (la distribution semble liée à l'activation du PvP via `EpisodeTimerManager`/`RoleDistributor`, hors du périmètre exploré) — valeur laissée telle quelle, à confirmer en jeu.

## Images

- Les images GitBook et externes (Pinterest, codelyoko.fr, Discord, DeviantArt) sont encore **hébergées ailleurs**. Certaines adresses peuvent disparaître.
- Lance `npm run images` en local pour les télécharger dans le projet.
- Plusieurs images viennent de sites tiers. Vérifie que tu as le droit de les réutiliser, ou remplace-les par tes propres visuels.
