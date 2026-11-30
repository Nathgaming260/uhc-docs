---
title: Taupe Gun
description: Mode de jeu où des taupes infiltrées sont désignées dans chaque équipe.
---

# 🕵️ Taupe Gun

Mode de jeu activable en plus (ou à la place) des rôles DC UHC. Quand le PvP est activé (`/dc pvp on`), des **taupes** sont désignées secrètement dans les équipes. Leur identité reste cachée un certain temps avant d'être révélée à tout le monde.

::: info Comment ça marche
La désignation des taupes se fait **immédiatement** à l'activation du PvP, mais leur **révélation** (le message qui annonce qui elles sont) est différée par un compte à rebours configurable.
:::

## Sélection des taupes

Deux modes de sélection existent, configurables par le staff :

- **Mode normal** (par défaut) : les taupes sont choisies en tournant sur les équipes réelles, une taupe au hasard par équipe à chaque passage, jusqu'à atteindre le nombre total voulu.
- **Mode Apocalypse** : tout le pool de joueurs est mélangé sans respecter les équipes réelles — n'importe qui peut devenir taupe, peu importe son équipe.

| Paramètre | Valeur par défaut |
|---|---|
| Nombre d'« équipes » de taupes | 1 |
| Taupes par équipe | 3 |
| Révélation des taupes | 20 minutes après activation du PvP |

## Super Taupes (optionnel)

Si le mode est activé par le staff, un sous-ensemble aléatoire des taupes déjà désignées devient **Super Taupe**, avec sa propre révélation (séparée, généralement plus tardive).

| Paramètre | Valeur par défaut |
|---|---|
| Révélation des Super Taupes | 40 minutes après activation du PvP |

::: tip Compte à rebours
Des rappels sont annoncés publiquement **30 secondes**, **10 secondes**, puis chaque seconde des **5 dernières secondes** avant la révélation.
:::

## Ce que reçoit une taupe

À sa révélation, chaque taupe reçoit un message privé avec ses commandes, et un kit :

- **1 épée en fer**
- **2 pommes en or** (4 pour une Super Taupe)

## Commandes

| Commande | Description |
|---|---|
| `/reveal` | La taupe se révèle volontairement à tout le monde (pseudo + numéro d'équipe) |
| `/sreveal` | Pareil, pour une Super Taupe |
| `/t <message>` | Chat privé entre toutes les taupes |
| `/claim` | Récupère le kit de taupe |
| `/dc moles` | (Staff) Liste les taupes actuelles |
| `/dc molehelp` | Aide sur le mode Taupe Gun |
| `/dc molepreview` | (Staff) Aperçu du message de révélation, sans désigner personne |

::: warning À noter
Se révéler soi-même (`/reveal` ou `/sreveal`) est **définitif** pour la partie : impossible de redevenir discret ensuite.
:::
