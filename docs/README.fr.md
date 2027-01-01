<h1 align="center"><img src="../icons/icon48.png" width="34" alt=""> Shopping Link Copier</h1>

[繁體中文](../README.md) · [English](README.en.md) · [简体中文](README.zh_CN.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · **Français** · [Español](README.es.md)

Copiez en un clic le titre et le lien d’un produit sur 10 sites marchands taïwanais, puis collez-les dans une note ou un message.

**[Télécharger la préversion · v1.0.1 ZIP](https://github.com/7mentori/Shopping-Link-Copier/releases/download/v1.0.1/Shopping-Link-Copier-v1.0.1.zip)**　·　[Dernière version stable](https://github.com/7mentori/Shopping-Link-Copier/releases/latest)　·　[Historique](../CHANGELOG.md)　·　[MIT](../LICENSE)

![Fiche produit TRPLUS avec le bouton flottant et la confirmation de copie en français à droite](images/fr/copy.png)

### Résultat du collage

Pour le produit ci-dessus, l’extension a retiré `?utm_source=readme` du lien et conservé la référence `014384440`.

```text
[特力屋] 泰國DKW 提把收納籃 沉穩灰 L
https://www.trplus.com.tw/p/014384440
```

## Installer dans Chrome 102+

1. Téléchargez le ZIP de la préversion ci-dessus et décompressez-le dans un dossier que vous conserverez.
2. Dans Chrome, ouvrez `chrome://extensions` et activez le **Mode développeur**.
3. Cliquez sur **Charger l’extension non empaquetée**, puis choisissez le dossier contenant directement `manifest.json`. Actualisez les fiches produit déjà ouvertes.

## Copier et déplacer le bouton

Sur une fiche produit, cliquez sur le **bouton flottant** à droite ou sur **l’icône de l’extension** dans la barre d’outils. Collez le résultat dans une note ou un message. Le menu Extensions de Chrome permet d’épingler l’icône.

Faites glisser le bouton pour le déplacer. Sa position est enregistrée automatiquement. Ici, il est placé à côté du titre.

![Bouton de copie déplacé entre le titre et l’icône en forme de cœur](images/zh_TW/position.png)

## Personnaliser la copie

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

![Options en français avec aperçu du format de copie et interrupteurs pour les dix sites](images/fr/settings.png)

</details>

## Sites pris en charge

PChome 24h · momo · Shopee Taiwan · Yahoo Shopping Taiwan · Books.com.tw<br>
Eslite Online · ETMall · Coupang Taiwan · TRPLUS · Ruten

L’interface suit la langue de Chrome. Elle existe en français, anglais, chinois traditionnel et simplifié, japonais, coréen et espagnol. Pour les autres langues, elle s’affiche en anglais. Les titres des produits restent dans leur langue d’origine.

## Confidentialité et limites

L’extension traite les fiches dans le navigateur et enregistre les réglages localement. Elle ne transmet aucune donnée produit à un service externe. Pour le presse-papiers, elle demande uniquement le droit d’écriture.

Ouvrez une fiche produit plutôt qu’une catégorie ou une page de résultats. Si le bouton manque, vérifiez les réglages du site et du bouton, puis attendez la fin du chargement. Une refonte, une connexion ou une vérification peut gêner la détection. Avant de partager une variante, rouvrez le lien pour vérifier la couleur ou la taille.

## Développement et tests

Chargez directement les sources, sans compilation. Exécutez la commande suivante avec Node.js à la racine du dépôt. Les tests simulent les pages et les API de Chrome. Pour les contrôles sur les sites, consultez le [plan de test](../TEST_PLAN.md).

```bash
node --test tests/test-*.js
```
