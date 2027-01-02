<p align="center">
  <a href="../README.md">English</a> · <a href="../README.zh-TW.md">繁體中文</a> · <a href="README.zh_CN.md">简体中文</a> · <a href="README.ja.md">日本語</a> · <a href="README.ko.md">한국어</a> · <strong>Français</strong> · <a href="README.es.md">Español</a>
</p>

<p align="center">
  <img src="../icons/icon128.png" width="72" alt="Logo de Shopping Link Copier">
</p>

<h1 align="center">Shopping Link Copier</h1>

<p align="center">
  Copiez en un clic le titre et le lien d’un produit sur 10 sites taïwanais. Collez-les dans un message, une liste de courses ou un comparatif de prix.
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/latest"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?label=stable&amp;color=16765A" alt="Dernière version stable"></a>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases"><img src="https://img.shields.io/github/v/release/7mentori/Shopping-Link-Copier?include_prereleases&amp;label=preview&amp;color=315BC4" alt="Dernière version, préversions comprises"></a>
  <a href="../LICENSE"><img src="https://img.shields.io/github/license/7mentori/Shopping-Link-Copier?color=555D6D" alt="Licence MIT"></a>
</p>

<p align="center">
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip"><strong>Préversion v1.0.1 · Extension ZIP</strong></a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.0/Shopping-Link-Copier-v1.0.0-source.zip"><strong>Version stable v1.0.0 · Sources ZIP</strong></a><br>
  <a href="https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1">Notes de version · v1.0.1</a> &nbsp;·&nbsp; <a href="https://github.com/7mentori/Shopping-Link-Copier/releases">Toutes les versions</a>
</p>

![Fiche produit TRPLUS avec le bouton flottant et la confirmation de copie en français à droite](screenshots/chrome-copy-fr.png)

*Fiche TRPLUS dans Chrome. Le bouton a été déplacé à côté du titre. Après un clic, la confirmation apparaît en bas à droite. Les captures présentent la préversion.*

[Installation](#installation) · [Copie](#copie) · [Réglages](#réglages) · [Sites](#sites) · [FAQ](#faq) · [Développement](#développement) · [Historique](#historique)

## Installation

Utilisez Chrome 102 ou une version ultérieure sur ordinateur sous Windows, macOS ou Linux. Le même ZIP convient à toutes les architectures. Aucune compilation ni inscription requise.

1. Décompressez une seule archive dans un dossier permanent. Pour la version stable, ouvrez le sous-dossier `Shopping-Link-Copier`. Dans la préversion, `manifest.json` se trouve à la racine du dossier extrait.
2. Dans Chrome, ouvrez `chrome://extensions` et activez le **Mode développeur**.
3. Cliquez sur **Charger l’extension non empaquetée**, puis choisissez le dossier contenant directement `manifest.json`. Actualisez les fiches produit déjà ouvertes.

> Pour mettre à jour, remplacez les fichiers dans le même dossier et cliquez sur « Actualiser » dans Chrome. Laissez l’extension installée pour conserver vos réglages.

## Copie

Sur une fiche produit, cliquez sur le **bouton flottant** à droite ou sur **l’icône de l’extension** dans la barre d’outils. Collez le résultat dans une note ou un message. Le menu Extensions de Chrome permet d’épingler l’icône.

### Résultat du collage

Pour le produit ci-dessus, l’extension a retiré `?utm_source=readme` du lien et conservé la référence `014384440`.

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

Faites glisser le bouton pour le déplacer. Sa position est enregistrée automatiquement. Ici, il est placé à côté du titre.

![Bouton de copie déplacé entre le titre et l’icône en forme de cœur](screenshots/chrome-drag.png)

## Réglages

Dans le menu Extensions de Chrome, ouvrez les **Options** de l’extension. Vos choix sont enregistrés automatiquement.

| Réglage | Par défaut | Fonction |
| --- | --- | --- |
| Bouton flottant | Activé | Masquez-le ou réinitialisez sa position. La barre d’outils reste utilisable. |
| Nom du site | Activé | Ajoutez le nom du site entre crochets avant le titre. |
| Ligne vide | Activée | Ajoutez deux sauts de ligne après l’URL pour séparer les produits. |
| Confirmation | 2 secondes | Désactivez le message ou choisissez 1, 2, 3 ou 5 secondes. |
| Sites pris en charge | Tous activés | Désactiver un site bloque les deux modes de copie sur ce site. |

<details>
<summary>Voir tous les réglages</summary>

![Options en français avec aperçu du format de copie et interrupteurs pour les dix sites](screenshots/chrome-settings-fr.png)

</details>

## Sites

PChome 24h · momo · Shopee Taiwan · Yahoo Shopping Taiwan · Books.com.tw<br>
Eslite Online · ETMall · Coupang Taiwan · TRPLUS · Ruten

L’interface suit la langue de Chrome. Elle existe en français, anglais, chinois traditionnel et simplifié, japonais, coréen et espagnol. Pour les autres langues, elle s’affiche en anglais. Les titres des produits restent dans leur langue d’origine.

## FAQ

### Pourquoi le bouton manque-t-il ou le titre est-il incorrect ?

Ouvrez une fiche produit plutôt qu’une catégorie ou une page de résultats. Si le bouton manque, vérifiez les réglages du site et du bouton, puis attendez la fin du chargement. Une refonte, une connexion ou une vérification peut gêner la détection. Avant de partager une variante, rouvrez le lien pour vérifier la couleur ou la taille.

### Puis-je copier sans le nom du site ?

Désactivez l’ajout du nom du site. Le titre et l’URL resteront sur deux lignes. Pour coller le produit suivant juste en dessous, désactivez aussi la ligne vide.

### Comment les liens sont-ils traités ?

L’extension retire les paramètres de suivi courants. La préversion convertit les URL Shopee au format `/product/{shopId}/{itemId}` et vérifie `gdid` sur les pages Yahoo `gdsale.asp`. Si le lien canonique mène à un autre produit, elle utilise l’URL du produit affiché.

### Confidentialité et limites

L’extension traite les fiches dans le navigateur et enregistre les réglages localement. Elle ne transmet aucune donnée produit à un service externe. Pour le presse-papiers, elle demande uniquement le droit d’écriture.

## Développement

La barre d’outils appelle le service worker de `background/`. Les deux boutons utilisent `content/` pour la copie. Le module `core/` détecte la page et vérifie le titre et l’URL avec les analyseurs propres aux sites dans `parsers/`. Le module `options/` enregistre les réglages dans `chrome.storage.local`.

Testé avec Node.js 24. Chargez directement les sources, sans compilation. Exécutez la commande suivante avec Node.js à la racine du dépôt. Les tests simulent les pages et les API de Chrome. Pour les contrôles sur les sites, consultez le [plan de test](../TEST_PLAN.md).

```bash
node --test tests/test-*.js
```

## Historique

**[v1.0.1 · Préversion](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.1)** · 2027-01-01<br>
Meilleure vérification des liens, détection affinée pour Shopee et Yahoo et interface en sept langues. Les options de copie désactivées le restent après la mise à jour.

**[v1.0.0 · Version stable](https://github.com/7mentori/Shopping-Link-Copier/releases/tag/v1.0.0)** · 2026-11-26<br>
Dix sites, deux modes de copie et une interface en anglais et en chinois traditionnel.

[Historique complet](../CHANGELOG.md) · [Toutes les versions](https://github.com/7mentori/Shopping-Link-Copier/releases)

---

Auteur · [7mentori](https://github.com/7mentori)　/　Licence · [MIT](../LICENSE)
