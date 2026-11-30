---
title: Télécharger et configurer Mumble
description: Guide pas à pas pour installer Mumble et rejoindre le serveur vocal.
---

# 🎙️ Télécharger et configurer Mumble

Mumble est le logiciel de communication vocale utilisé pendant les parties. Voici comment l'installer et le configurer pour rejoindre le serveur en quelques minutes.

## 1. Télécharger Mumble

Rends-toi sur le site officiel : [mumble.info](https://www.mumble.info/downloads/) et télécharge la version correspondant à ton système (Windows, macOS ou Linux).

::: tip
Mumble est gratuit et open source. Télécharge-le uniquement depuis le site officiel pour éviter les versions modifiées.
:::

## 2. Installer et lancer

1. Lance l'installateur téléchargé et suis les étapes (Suivant → Suivant → Installer).
2. Au premier lancement, un assistant de configuration audio peut s'ouvrir : choisis ton micro et tes écouteurs/enceintes, puis règle le volume du micro.
3. Tu peux passer les étapes d'enregistrement de ta voix (certificat), elles ne sont pas obligatoires.

## 3. Se connecter au serveur

1. Dans Mumble, va dans **Serveur** → **Se connecter...** (ou **Server** → **Connect...** si le logiciel est en anglais).
2. Clique sur **Ajouter un nouveau serveur** (**Add New**).
3. Remplis les champs :

| Champ | Valeur |
|---|---|
| Nom (Label) | ce que tu veux, ex. "Nath UHC" |
| Adresse (Address) | `mumble11.omgserv.com` |
| Port | `10008` |
| Nom d'utilisateur | ton pseudo |

4. Clique sur **OK**, puis double-clique sur le serveur ajouté pour te connecter.

::: warning
Si une alerte de certificat apparaît, c'est normal pour un serveur Mumble — accepte-la pour continuer.
:::

## 4. Configurer la touche pour parler (Push-to-Talk)

Par défaut, Mumble peut détecter automatiquement quand tu parles (activation par la voix), ce qui capte parfois les bruits de fond. Pour une touche dédiée :

1. Va dans **Configurer** → **Paramètres** (**Configure** → **Settings**).
2. Section **Audio Input**, choisis **Push-to-Talk**.
3. Dans **Raccourcis clavier** (**Shortcuts**), associe une touche (ex. `Alt` ou une touche de souris) à l'action **Push-to-Talk**.
4. Clique sur **OK** pour sauvegarder.

## 5. Rejoindre le bon salon

Une fois connecté, double-clique sur le salon vocal approprié dans l'arborescence à gauche pour le rejoindre (le staff annonce généralement le salon à utiliser en jeu ou sur Discord).

::: tip Problème de son ou de micro ?
Vérifie dans **Configurer** → **Paramètres** → **Audio Input/Output** que le bon périphérique est sélectionné, et fais un test avec la jauge de volume affichée en temps réel.
:::
