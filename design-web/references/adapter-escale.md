# Adapter le modèle Escale

**Essayer** · Ouvrir [index.html](../assets/escale/index.html) dans un navigateur. Écrire « Capri », choisir un paysage, changer l’encre, télécharger le SVG puis préparer un tirage. Le fichier texte obtenu reste local. Le nom, les montants et les offres illustrent une marque fictive. L’affiche est une composition de démonstration, sans promesse de fichier certifié pour le tirage.

**Réutiliser** · Copier le dossier entier [escale](../assets/escale/) dans un dossier vide dédié au nouveau projet. Dupliquer la [fiche de conception](modele-de-site.md) en dehors du dossier public. Ne jamais modifier l’original du skill pour produire le site d’un client.

**Repères visuels** · [Premier écran](apercus/escale-bureau.png) · [Téléphone](apercus/escale-mobile.png) · [Aperçu interactif sur téléphone](apercus/escale-composition.png) · [Tarifs](apercus/escale-formats.png) · [Fin de page](apercus/escale-signature.png). Ces captures de la démonstration locale restent hors du dossier de site.

## Choisir la bonne base

| Besoin | Ce que l’on garde | Ce que l’on adapte |
|---|---|---|
| Un site de service très proche | Premier écran centré, proportions, champ, réponse sur place, comparaison, FAQ, signature | Motif, exemples, texte, logique métier et destination |
| La même allure avec une autre action | Contraste éditorial, trame des bords, papier, rythme et fin | La zone centrale devient un calendrier, une recherche ou un choix de produits |
| L’idée seule | Rapport entre identité, produit et action | Repartir du métier, changer librement composition et code |
| Retouche d’un site déjà livré | Le projet d’origine et les composants validés | Transposer la solution utile sans recopier le dossier entier |

## Fichiers modifiables

- [index.html](../assets/escale/index.html) contient le premier rendu, la navigation, les SVG des pictogrammes, les accroches, l’outil, les questions, la signature et le formulaire mobile dans le DOM. Les commentaires A à D marquent les groupes. Adapter le titre de page, la description, la langue et les libellés accessibles.
- [style.css](../assets/escale/style.css) sépare les variables, le premier écran, les offres, le formulaire, la fin de page et les adaptations responsives. Ajuster les mots avant d’arrêter la taille du H1 ou du pied. Pour un autre mot, ajuster aussi la taille de `.signature` jusqu’à tenir sur une ligne aux deux extrêmes.
- [atelier.js](../assets/escale/atelier.js) commence par `encres`, `scenes` et `offres`. La première partie donne le contenu de la démonstration. La deuxième dessine les affiches. Les suivantes règlent le parcours, les cartes, le formulaire et l’aide. Vérifier la cohérence avec les boutons, les valeurs du sélecteur et les clés de thème dans le HTML.
- [voilier.svg](../assets/escale/voilier.svg) et [phare.svg](../assets/escale/phare.svg) sont les deux dessins de bord. Le motif en points est appliqué avec un masque radial en CSS. Leur encre claire est définie dans les SVG. Le soleil de l’onglet est dans [soleil.svg](../assets/escale/soleil.svg), le signe de l’en-tête est le symbole `cap`.
- Les trois SVG de curseurs servent aux pointeurs fins. Les sous-ensembles latins locaux de Geist et Instrument Serif sont fournis avec leurs notices dans `polices/`. Vérifier la couverture des caractères si la langue change. Les lettres du fichier SVG téléchargeable dépendent de Georgia ou de la sérif disponible sur l’appareil.

## Exemple de transformation complète

**Cas fictif** · Un relieur veut que ses visiteurs préparent une demande de restauration. Aucun tarif ni délai n’a été donné.

1. Remplacer Escale par le nom vérifié. Choisir le geste de couture ou une presse en trame. Laisser respirer le milieu. Revoir le signe, le favicon et les couleurs du papier.
2. Le titre peut devenir « Quel livre voulez-vous restaurer ? ». La ligne d’aide demande ce qui se détache ou manque. Les entrées rapides peuvent distinguer le dos, la couverture et les pages.
3. Conserver l’espace de saisie et la commande courte. Retirer les couleurs si elles ne changent aucune décision. Remplacer le dessin d’affiche par un récapitulatif corrigible du livre, de son état et de l’intervention souhaitée.
4. Pour « pages détachées et dos fendu », reprendre les deux symptômes. Proposer la prochaine précision utile. Ne pas diagnostiquer un objet ni produire de devis ferme sur ce seul texte.
5. Utiliser des photos autorisées avant/après, avec le travail effectué. À défaut, légender des exemples de gestes. Remplacer les cartes de prix par les interventions réellement proposées si le tarif doit être confirmé après examen.
6. Conserver une seule demande accessible là où le visiteur agit. Dans le modèle, le fichier est téléchargé. Pour un vrai envoi, relier au canal autorisé et changer libellés, traitement d’erreur, mention sur les données et confirmation ensemble.
7. Refaire la dernière illustration et les questions autour du dépôt, du transport ou de l’examen du livre, uniquement avec les réponses du relieur.

## Avant tout usage public

- Chercher les restes de l’exemple, y compris « Escale », les villes, les euros, les formats, les dessins, les titres d’onglets, les noms de téléchargement, les textes cachés et la clé `escale.encre.v1`. Garder l’autonomie du thème par projet.
- Remplacer ou supprimer les comportements du métier d’origine. Les trois dessins sont fixes. Taper « Oran » change leur titre et ne génère aucune vue géographique. Aucun modèle distant, envoi, paiement, compte client ou outil de mesure n’est relié.
- L’outil dynamique nécessite JavaScript. Si le projet doit être indexé, produire le contenu pertinent en HTML initial avec le bon domaine et les vraies URL. La démonstration porte volontairement `noindex,nofollow`. Réexaminer cette directive pour la version publique validée, en laissant les copies privées hors index.
- Rejouer la [vérification](verification.md) sur la copie avec le contenu final et la destination de test autorisée. Garder notes et captures hors de la racine livrée. L’exemple est autonome et n’inclut aucun droit de publication.