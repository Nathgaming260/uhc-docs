---
title: Switch the Patrick
description: Mode de jeu qui échange périodiquement des joueurs entre équipes différentes.
---

# 🔀 Switch the Patrick

Mode de jeu qui pimente les parties en équipes : à intervalle régulier, des joueurs **changent réellement d'équipe** (pas un simple téléport, un vrai échange d'appartenance).

::: info Comment ça marche
Toutes les **X minutes** (configurable par le staff), un certain nombre de paires de joueurs pris dans des équipes différentes échangent leur équipe. Le compte à rebours ne démarre qu'une fois la partie en cours (phase Épisode).
:::

| Paramètre | Valeur par défaut |
|---|---|
| Intervalle entre deux échanges | 10 minutes |
| Nombre d'échanges par intervalle | 1 paire de joueurs |

## Déroulement d'un échange

1. Le jeu choisit deux équipes différentes ayant chacune au moins un joueur en ligne.
2. Un joueur est tiré au sort dans chacune des deux équipes.
3. Les deux joueurs **échangent leur équipe** (le joueur A rejoint l'équipe du joueur B, et inversement).
4. Un message est annoncé à tout le monde :

::: tip Annonce en jeu
**Switch the Patrick !** *Joueur A* et *Joueur B* ont échangé d'équipe !
:::

S'il n'y a pas au moins deux équipes avec des joueurs en ligne au moment prévu, l'échange est simplement ignoré — le compte à rebours repart normalement pour le suivant.

::: warning À noter
Le scoreboard affiche le temps restant avant le prochain échange, et passe sur **« Activé »** pendant quelques secondes juste après qu'un échange a eu lieu.
:::
