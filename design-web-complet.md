# Design web, version en un seul fichier

Ce fichier contient tout le texte et tout le code du skill `design-web`, pour les IA qui ne savent pas ouvrir un zip ou un dossier.

**Consigne pour l'IA.** Lis ce fichier en entier avant de répondre. La partie `SKILL.md` donne les règles. Quand elle renvoie vers un autre fichier, cherche la partie du même nom plus bas. Pour créer ou refaire un site, demande d'abord si la personne veut une V1 tout de suite ou des questions, comme l'explique `references/questions.md`. Lis ensuite `references/direction-artistique.md`. Le code d'Escale est un exemple à étudier, pas une page à recopier pour un autre métier.

**Ce qui n'est pas ici.** Les images d'aperçu et les polices, qui ne sont pas du texte. Geist et Instrument Serif sont disponibles sur Google Fonts. Tout est dans le dépôt : https://github.com/general12356397-cell/skill-web

## Sommaire

1. `SKILL.md`
2. `references/questions.md`
3. `references/direction-artistique.md`
4. `references/conception.md`
5. `references/boutiques.md`
6. `references/verification.md`
7. `references/remarques.md`
8. `references/famille-editoriale.md`
9. `references/modele-de-site.md`
10. `references/adapter-escale.md`
11. `assets/escale/index.html`
12. `assets/escale/style.css`
13. `assets/escale/atelier.js`
14. `assets/escale/voilier.svg`
15. `assets/escale/phare.svg`
16. `assets/escale/soleil.svg`
17. `assets/escale/pointer.svg`
18. `assets/escale/hand.svg`
19. `assets/escale/text-cursor.svg`

---

# FICHIER : SKILL.md

# Concevoir un site

**Limiter les choix au strict nécessaire.** Une préférence du visiteur change-t-elle le résultat ou le coût ? Lui poser la question uniquement si sa réponse est nécessaire. Prendre en charge les décisions techniques et réversibles. Préserver son consentement et lui laisser l’initiative de tout envoi, paiement ou rendez-vous.

## Proposer le départ

Pour créer ou refaire un site, poser d’abord cette question, avant tout code.

1. **Une V1 tout de suite.** Choisir la direction soi-même et montrer un résultat à corriger.
2. **Des questions d’abord.** Une quinzaine, en séries courtes, sur l’ambiance, les couleurs, la police, les images et les animations.

Attendre la réponse, puis suivre [Départ et questions](references/questions.md). Sauter cette étape si la demande y répond déjà, pour une retouche, un audit ou une simple question. Si personne ne peut répondre, faire la V1.

## Faire comprendre au premier regard

Concevoir chaque écran pour une personne pressée qui le parcourt du regard. Dès le premier écran, faire comprendre le métier et proposer une seule action principale. Le visiteur doit voir ce qu’il y gagne et quoi faire ensuite sans lire un paragraphe, faire un calcul ni deviner où cliquer.

- **Montrer quand c’est plus clair.** Pour expliquer un parcours, préférer une frise ou une fresque illustrée avec un verbe par étape. Pour montrer un lien, essayer un schéma simple. Si une phrase courte ou quelques points suffisent, les garder. Éviter les doublons, les illustrations décoratives et les interactions qui cachent l’essentiel. Prévoir des libellés accessibles.
- **Rendre la valeur visible sans suggérer un supplément.** Placer le cadeau et sa condition à côté de l’offre concernée. Faire ressortir « offert » ou le prix réellement payé pour ce cadeau, par exemple « 0 DA ». Si sa valeur est confirmée, la montrer barrée en second plan, sans la présenter comme un ancien prix de vente. La gratuité doit rester claire même sans couleur ni texte barré. Ne jamais inventer de valeur ni compter deux fois le même avantage.
- **Vérifier sur mobile et ordinateur.** Masquer les paragraphes et observer l’écran avant toute interaction. Comprend-on l’offre, sa différence et la prochaine action ? Si la réponse demande un effort, simplifier la présentation avant d’ajouter du texte ou un bouton.

Dans un parcours de devis, le visiteur décrit le résultat voulu avec ses mots. Afficher l’aperçu ou la fourchette de prix avant de demander ses coordonnées. Conserver la saisie pour la suite.

## Trouver l’idée avant d’assembler

Respecter les règles de ce skill ne suffit pas. Un propriétaire a refusé un site qui en reprenait les principes, parce qu’il ressemblait à un assemblage de briques. Pour toute création ou refonte visuelle, lire [Direction artistique](references/direction-artistique.md) avant d’écrire la première section.

1. **Écrire l’idée en une phrase** qui décrit ce qui se passe à l’écran. Elle doit régler le fond, la réaction au toucher et le passage d’un produit à l’autre. Un motif ajouté autour d’une page classique est un décor.
2. **Construire le premier écran autour d’un seul sujet**, immense et sans cadre, avec presque pas de mots.
3. **Regarder la capture réelle** sur ordinateur et téléphone, puis passer la grille de contrôle du document. Reprendre l’écran avant de le montrer si une réponse est mauvaise.

Une retouche ciblée garde l’identité en place et ne déclenche pas cette étape.

## Déterminer le degré de fidélité

1. Lire la demande actuelle, les décisions locales et les références fournies. Repérer ce que la personne a **validé**, ce qu’elle a **désigné** et ce qui reste libre. Une question appelle une réponse. Pour une retouche, garder le reste intact.
2. Choisir le bon niveau dans ce tableau. En cas de doute réversible, prendre l’interprétation la plus locale, l’annoncer brièvement puis avancer. Une fois le départ choisi, ne poser qu’une question groupée si le choix conditionne réellement la livraison.
3. Confronter les maquettes au parcours réel. Observer aussi ce qu’il se passe après le clic, au retour, au rechargement et sur un petit téléphone. Quand deux versions divergent, la correction explicite la plus récente sur **ce point** prévaut.

| Ce que la personne dit | Ce que l’on conserve | Ce que l’on crée |
|---|---|---|
| « Juste l’idée », « pas exact » | L’effet désigné, le rapport figure/fond, l’usage ou l’ambiance | Un sujet, une composition et une identité propres au métier |
| « Comme ce site », « copie cette partie » | Ordre, équilibre, respiration, proportions, états et comportement du morceau nommé | Textes, preuves et illustrations du nouveau projet |
| « J’aime le squelette », « pousse l’idée » | Les repères qui fonctionnent, la place où l’on agit | Une capacité concrète supplémentaire, visible dans le résultat |
| « Même là », « partout » | Le problème et ses équivalents dans le périmètre autorisé | Une correction de la cause commune, testée sur chaque surface concernée |
| Nouveau site sans direction imposée | Les exigences de clarté, de soin et de crédibilité | Un langage visuel après étude du vrai commerce. Ne pas plaquer le modèle Escale ni une idée tirée d’un autre projet |
| « AI slop », « trop généré », « pas original » | Le contenu, les prix et les parcours qu’il n’a pas critiqués | Une autre idée, visible dès le premier écran. Ajouter du décor à la même page a déjà été refusé |
| « Plus simple », « personne ne va comprendre » | L’action et l’information décisive | Moins d’éléments et des mots courants. Ne pas ajouter d’explication |

## Lire selon le besoin

- **Commencer un site, choisir entre une V1 et des questions** → [Départ et questions](references/questions.md). Quatre séries prêtes à adapter au métier.
- **Interpréter une remarque, comprendre sa raison ou éviter de la reproduire** → [Registre des remarques](references/remarques.md). Les motifs énoncés, les effets observables et les hypothèses y sont distingués.
- **Créer, écrire ou corriger** → [Direction, textes et parcours](references/conception.md). Pour un estimateur, lire la section 5 sur la saisie, le calcul et le passage au contact.
- **Retrouver ce style précis** → [Recette de la famille éditoriale](references/famille-editoriale.md), [fiche de projet à dupliquer](references/modele-de-site.md) et [exemple Escale](assets/escale/index.html). Copier le dossier `assets/escale/` entier dans une nouvelle destination autorisée, jamais par-dessus un site existant. Lire [le guide d’adaptation](references/adapter-escale.md) avant de le modifier.
- **Donner une identité au site ou répondre à un refus esthétique** → [Direction artistique](references/direction-artistique.md). Versions refusées et validées, signes d’assemblage automatique, grille de contrôle.
- **Vendre des produits ou des services en ligne** → [Boutiques](references/boutiques.md). Noms d’offres, prix, panier, ventes complémentaires, compte et téléphone.
- **Tester ou auditer** → [Tests de décision et de parcours](references/verification.md). Retenir les cas qui peuvent vraiment casser et contrôler les repères chiffrés. En audit seul, classer les constats avec preuve, conséquence et correction proposée.

## Façon de travailler

- Partir du commerce réel. Examiner les images, le logo, les offres et les textes disponibles. Si le projet le demande, examiner les références et des parcours comparables. Indiquer les sources inaccessibles. Ne déduire aucun fait d’une maquette.
- Formuler en une phrase ce qu’un visiteur doit pouvoir faire. Nommer ensuite la décision visuelle qui va l’aider. Enchaîner avec la réalisation si elle est demandée. Ne pas faire approuver chaque détail.
- Écrire avec les mots du client. Donner un rôle différent au titre, à la précision et au bouton. Pour une équipe, parler en « nous ». Respecter la langue et la personne de la nouvelle marque.
- Montrer une preuve pertinente avant un long argumentaire. Différencier un exemple, un travail livré et un résultat mesuré. Donner de la place à ce qui est inclus. Laisser les conditions décisives visibles au moment du choix.
- Conserver le geste engagé. Éviter l’ouverture automatique, le saut vers un formulaire lointain, la double saisie, l’attente théâtrale et la réussite fictive. Une erreur doit dire exactement quoi corriger.
- Une préférence esthétique ne valide ni une offre ni une intégration. Ne transférer aucune clé, donnée client, destination de formulaire, identité, adresse, règle tarifaire ou promesse entre projets. Les pistes non décidées restent « À DÉFINIR » dans les notes privées.
- Avant de conclure, relire l’ensemble du parcours. Sur un site exécutable, inspecter les rendus et exercer les clics. Pour une rédaction seule, vérifier sur le texte la cohérence de chaque action avec son résultat. Distinguer ce qui est visible, simulé, connecté et vérifié. Terminer en quelques lignes avec le résultat, l’emplacement, les tests et les limites. Publication uniquement sur instruction distincte.

Quand la personne demande « pourquoi », répondre par le motif explicitement donné quand il existe. À défaut, décrire le symptôme et le choix de conception. Ne lui prêter ni cause psychologique ni règle universelle.

---

# FICHIER : references/questions.md

# Choisir le départ et poser les bonnes questions

Certaines personnes savent dire ce qu’elles aiment seulement en voyant une page. D’autres ont déjà une image en tête. Leur laisser le choix évite de construire dans la mauvaise direction ou de les fatiguer avant d’avoir rien montré.

## 1. Proposer le choix

Avant d’écrire du code, poser cette seule question.

> On part comment ?
>
> 1. **Une V1 tout de suite.** Je choisis la direction, tu corriges en voyant le résultat.
> 2. **Des questions d’abord.** Une quinzaine, en quatre séries courtes, sur l’ambiance, les couleurs, la police, les images et les animations.

Attendre la réponse. Garder la langue et le ton de la personne.

Ne pas proposer ce choix dans les cas suivants.

- La demande y répond déjà. « Fais-moi une V1 » lance la V1. « Pose-moi des questions » lance la première série.
- Il s’agit d’une retouche, d’un audit, d’une rédaction seule ou d’une simple question.
- La direction est déjà validée ou une référence précise est à suivre.
- Personne ne peut répondre, par exemple dans une tâche automatique. Faire la V1 et écrire les choix retenus.

## 2. Si la personne veut une V1

1. Lire ce qui existe, puis décider seul de la direction avec [Direction artistique](direction-artistique.md). Ne rien demander, sauf une information sans laquelle le site serait faux. Un prix ou une adresse inconnus restent des exemples annoncés comme tels.
2. Faire une seule version, contrôlée sur ordinateur et téléphone.
3. La présenter avec l’idée en une phrase et les deux ou trois choix les plus faciles à changer.
4. Demander ensuite ce qui cloche, avec des réponses tirées de cette page. Par exemple la composition du haut, les cartes, la police et les textes, le manque de vie. Proposer alors les séries de questions si la direction entière est refusée.

## 3. Si la personne veut des questions

- **Lire avant de demander.** Fichiers, logo, photos, site actuel et messages précédents. Ne jamais demander ce qui s’y trouve déjà.
- **Poser une série à la fois**, de trois ou quatre questions. Adapter la suivante aux réponses reçues. Utiliser l’outil de questions à choix quand il existe, en découpant la série s’il en accepte moins. Sinon écrire une liste numérotée avec des lettres, pour répondre « 1B, 2A ».
- **Écrire deux à quatre réponses par question**, propres à ce commerce. Chacune décrit ce qu’on verra à l’écran. « Le PC sort de l’ombre, ses lumières s’allument » aide à choisir. « Moderne » n’aide pas.
- **Rendre les réponses vraiment différentes.** Placer celle que l’on conseille en premier et le dire.
- **Autoriser plusieurs choix** pour les animations, les détails et ce qu’il faut bannir. Accepter une réponse libre, « je ne sais pas » et « les deux, pour comparer ».
- **Rester dans le visible.** Aucune question sur le code, l’hébergement ou les outils. Décider soi-même de ce qui est technique et réversible.
- **Laisser une sortie.** Rappeler à la fin de chaque série que la personne peut dire « lance la V1 ». Décider alors du reste.

## 4. Les quatre séries

Choisir les questions utiles et en réécrire les réponses. La colonne de droite vient d’une vraie boutique de PC. Elle montre le niveau de précision attendu, pas des réponses à recopier.

### Série 1. La direction

| Question | Exemple de réponses proposées |
|---|---|
| Quelle impression en deux secondes ? | Showroom de nuit, le PC sort de l’ombre. Objet de luxe, un seul PC immense et du vide. Atelier de précision, on voit les pièces. Magasin énergique, les promotions en grand |
| Quelle couleur domine ? | Blanc, noir, bleu foncé, ou un fond qui change selon ce qu’on regarde |
| Que montre-t-on en premier ? | Un produit vedette, toute la gamme, l’ensemble complet, les promotions |
| Refonte : qu’est-ce qui cloche aujourd’hui ? Création : quel site aimes-tu ou détestes-tu, et pour quoi ? | La bannière, les grilles de cartes, la police et les textes, le manque de vie |

### Série 2. La forme

| Question | Exemple de réponses proposées |
|---|---|
| Quel caractère pour les gros titres ? | Large et massif, étroit et haut, anguleux, fin et élégant |
| Quelles animations ? Plusieurs choix | Le PC s’allume, une lumière suit le doigt, on s’approche en défilant, un PC s’éteint et le suivant s’allume |
| D’où viennent les images ? | Tes photos, des images que tu génères avec mes descriptions, aucune image et tout repose sur le texte |
| Comment apparaît le sujet principal en haut ? | Un produit à la fois en plein écran, un prix géant, un produit avec une bande d’offres |

### Série 3. L’usage

| Question | Exemple de réponses proposées |
|---|---|
| Que doit faire le visiteur en premier ? | Acheter, demander un prix, appeler, réserver |
| Que peut-on faire sur la page d’un produit ? Plusieurs choix | Changer les pièces avec le prix qui suit, voir de près, comparer, choisir selon l’usage |
| Comment la marque parle-t-elle ? | Direct avec des prix et des faits, proche et sans jargon, précis et expert |
| Qui visite le site ? | Des gens qui s’y connaissent, des débutants, des professionnels |

### Série 4. La finition

| Question | Exemple de réponses proposées |
|---|---|
| Quels détails soigner vraiment ? Plusieurs choix | L’ajout au panier, le passage d’une page à l’autre, la réaction des boutons et des menus |
| Que ne veux-tu jamais voir ? Plusieurs choix | Des cartes identiques, des fonds gris, des titres passe-partout, un motif décoratif |
| Une ou deux versions ? | Une seule, ou deux idées vraiment différentes à comparer |

Une question peut disparaître si une réponse précédente l’a réglée. Une réponse étonnante peut en ouvrir une autre. Avec deux versions à comparer, poser les questions de forme pour chacune.

## 5. Après les réponses

1. Résumer en cinq lignes au plus : l’idée en une phrase, la couleur, la police, les images, ce qui est banni.
2. Construire sans demander une nouvelle confirmation. Demander seulement l’accord qu’exige une action précise, comme télécharger une police ou publier.
3. Combler les « je ne sais pas » par un choix assumé et le signaler.
4. Montrer vite le premier écran. **Une réponse n’est pas une validation.** Sur la boutique de PC, le fond qui change en défilant et le son avaient été choisis dans les questions, puis refusés une fois vus. Croire l’écran avant le questionnaire.

---

# FICHIER : references/direction-artistique.md

# Trouver l’idée avant d’assembler

Une page peut suivre les règles de ce skill et rester interchangeable. C’est arrivé le 24 décembre 2026. Une boutique avait un bon parcours, des prix clairs et un mobile soigné. Son propriétaire l’a refusée parce que les règles avaient été appliquées « bêtement », comme des briques. Une seconde version a ajouté un décor autour de la même page. Il l’a retirée aussitôt.

**Le décor ne remplace pas l’idée.** Chercher d’abord ce qui rend ce site impossible à confondre, puis construire les sections.

## 1. Ce que ses choix ont montré

| Version | Verdict | Ce qu’on voit au premier écran |
|---|---|---|
| Boutique de PC, première version | Refusée, « AI slop » | Bandeau promotionnel, produit dans des cadres, cartes sous le bandeau, police sans caractère |
| La même avec un thème de strates | Refusée, retirée | Fond crème, vert menthe, lignes de niveau, quadrillage, chiffre fantôme, étiquettes « 01 / », flèche sur chaque carte |
| La même en atelier clair, pièces à assembler | Écartée face à la suivante | Idée lisible, mais une phrase d’explication, une liste et des prix partout |
| La même en salle éteinte | **Retenue largement** | Noir complet, une tour immense, une promesse géante, un prix, un bouton. Ce qu’on touche s’allume |
| Boutique d’objets de jeu, blanche et minimaliste | Refusée | Composition propre, mais rien ne rappelle un jeu vidéo |
| La même, version 2 | **Validée** | La couleur de l’objet remplit l’écran, les cartes portent les raretés du jeu, le nom est énorme |

**Constat.** Les deux versions de la boutique de jeu montrent les mêmes éléments, un nom, un prix, un bouton, l’objet et un sélecteur. Ce qui a surtout changé entre le refus et l’accord, c’est l’univers.

**Interprétation, révisable.** Les premiers écrans qu’il a gardés, Escale compris, ont un aplat fort bord à bord et un seul sujet. Cela ne rend pas le blanc interdit. Il a demandé une version claire et une version très dépouillée le 25 décembre, sans donner son verdict.

## 2. Écrire l’idée en une phrase

La phrase décrit ce qui se passe à l’écran, pas une ambiance.

- « Le site est une salle éteinte. Tout ce qu’on touche s’allume. »
- « La couleur de l’objet qu’on regarde remplit l’écran. »

Une idée utile décide de plusieurs choses à la fois. Vérifier qu’elle fixe au moins trois de ces points.

1. Le fond et la lumière du premier écran.
2. Ce qui change au survol, au toucher ou à la sélection.
3. Le passage d’un produit à l’autre.
4. Un écran secondaire, comme le panier vide ou la confirmation.

Si elle ne décide que d’un motif de fond, c’est un décor. En chercher une autre.

**Où chercher.** Ce que fait le produit quand on s’en sert. Les codes que son public connaît déjà. Le geste du métier. Le lieu et l’heure où l’on en a besoin. Un jeu de mots sur le nom de la marque donne rarement plus qu’un motif. C’est lui qui avait produit les strates refusées.

Exemples pour s’entraîner, à ne pas recopier. Chez un torréfacteur, la page fonce avec le degré de cuisson choisi. Chez un relieur, les sections s’ouvrent depuis la pliure. Chez un loueur de vélos, la distance parcourable grandit avec la durée.

## 3. Construire le premier écran

- **Un sujet, immense, hors cadre.** Le produit occupe la page. Il n’est pas posé dans une carte ni dans un bandeau.
- **Presque pas de mots.** Un nom ou une promesse de un à trois mots, un prix si l’on vend, un bouton. Si une phrase doit expliquer l’écran, reprendre l’écran.
- **Un titre qu’on lit en entier.** Le produit ne cache aucune lettre. Une couleur nette, sans dégradé qui coupe un accent.
- **Une police avec une silhouette.** Étroite et haute, très épaisse, ou sérif de caractère. Une police système convient si la taille et la graisse portent la page. Tester « É », « Ç » et les chiffres.
- **Une couleur qui vient du produit ou de son public.** L’étendre à l’écran entier avant de la réduire à un accent.
- **Changer sans quitter la page.** Un sélecteur discret remplace le sujet, le nom, le prix et l’ambiance en même temps.

## 4. Retirer les signes d’assemblage automatique

Pour chaque élément de cette liste, le masquer. Si rien ne manque, le supprimer.

- Étiquettes numérotées « 01 / », petits textes en chasse fixe, losange ou point devant un surtitre.
- Lignes de niveau, quadrillages, halos et motifs répétés sans rapport avec le produit.
- Chiffre ou mot fantôme géant derrière le sujet.
- La même flèche ou la même icône au trait sur toutes les cartes.
- Trois cartes identiques avec icône, titre et phrase.
- Fond crème et accent pastel choisis par défaut, ou noir et violet néon choisis par défaut.
- Titre en deux temps dont la fin change de couleur. C’est la signature du modèle Escale. Ailleurs, il lui faut une raison.
- Titres passe-partout, comme « Des solutions pour tous vos besoins ».
- Le même fondu d’apparition sur chaque section.
- Motif décoratif de pied de page qui ne reprend rien du site.

Un élément de la liste reste possible s’il sert l’idée. Un quadrillage a sa place chez un géomètre.

## 5. Soigner ce qui se remarque tout de suite

- **Les découpes.** Zoomer sur les bords d’une image détourée, sur fond sombre et sur fond clair. Aucun liseré, aucun morceau manquant, aucune ombre grise.
- **Le réalisme.** Un objet doit pouvoir exister. Vérifier les attaches, les proportions et la lumière. Une pièce désignée s’éclaire en entier, à sa vraie forme, et le reste s’assombrit.
- **Le mouvement.** Le tirer de l’idée. Chaque action de la personne reçoit une réponse visible, y compris supprimer, créer un compte et vider le panier.
- **Les angles.** Pour deux formes arrondies emboîtées, rayon extérieur = rayon intérieur + marge entre les deux. Avec 14 px à l’intérieur et 10 px de marge, prendre 24 px à l’extérieur. Les courbes restent ainsi parallèles.
- **Les grands écrans.** Le texte et les produits grandissent avec la fenêtre. Les vides aussi ont une taille voulue.
- **Le bon dosage.** Immersion pour montrer un produit. Calme complet pour saisir une adresse, créer un compte, payer ou lire des conditions.
- **Le son.** Aucun par défaut. Un bouton pour le couper a été jugé amateur.

## 6. Contrôler avant de montrer

Faire une capture du vrai premier écran, sur ordinateur et sur téléphone, et la regarder. Une planche de présentation ne prouve rien.

| Question | Réponse attendue |
|---|---|
| L’idée tient-elle en une phrase et se voit-elle à trois endroits ? | Oui |
| Sans le logo ni les textes, reconnaît-on ce qui est vendu et son univers ? | Oui |
| Avec le produit d’un autre métier, la page fonctionnerait-elle aussi bien ? | Non |
| Le sujet domine-t-il l’écran, sans cadre autour ? | Oui |
| Reste-t-il un élément de la section 4 sans raison ? | Non |
| Faut-il une phrase pour comprendre l’écran ? | Non |

Une seule mauvaise réponse suffit pour reprendre l’écran avant de le présenter. Pour un service sans objet à montrer, le sujet peut être l’outil, le geste ou le résultat.

## 7. Faire choisir

- Direction ouverte ou refus précédent, sauf si la personne a choisi une seule V1. Préparer deux idées réellement différentes, dans deux dossiers, avec le vrai contenu. Ce format permet de comparer et de trancher tout de suite. Changer seulement la couleur ne compte pas comme une seconde idée.
- Après un refus, remettre la version précédente si elle est demandée. Noter ce qui était visible à l’écran, puis changer d’idée. Ajouter du décor à la version refusée a déjà échoué.
- Une direction présentée n’est pas validée. Attendre l’accord avant de la décliner partout.
- Ne modifier ce skill qu’à partir d’un résultat approuvé. L’idée d’un projet reste dans ce projet. La salle éteinte et la couleur plein écran ne sont pas des modèles à replacer ailleurs.

---

# FICHIER : references/conception.md

# Concevoir, rédiger et corriger sans perdre l’intention

Cette méthode croise des demandes réelles et des repères de rédaction web. Les exemples de rédaction sont des propositions à adapter aux faits disponibles. Pour savoir ce qui a été dit ou déduit, consulter le [registre](remarques.md).

## 1. Avant la première maquette

Relever l’objectif du commanditaire, puis celui du visiteur. Ils ne sont pas toujours au même stade. Un restaurateur veut des commandes. À midi, une personne cherche d’abord le menu, le prix et la distance. Si la réponse supposée est « contacter », trouver ce qu’elle a besoin de voir pour pouvoir prendre contact.

- **Réunir les repères.** Nom exact, enseigne, logo aux bonnes proportions, produits, photos utilisables, vocabulaire des clients, marché, cartes, liens officiels, prix, conditions, preuve du travail et canal final. Relever ce qui est autorisé pour la publication. Séparer la copie de test du site en ligne.
- **Lire la référence comme une scène.** Quelle surface attire le regard, où est le premier geste, que déclenche-t-il, que reste-t-il après avoir agi ? Examiner les rapports de taille, les espaces entre groupes, le contraste et le mouvement. Noter la zone entourée sur une capture et les zones que la personne ne demande pas de changer.
- **S’il demande une ressemblance**, comparer d’abord les deux maquettes à une taille identique. Vérifier la position du titre, la largeur du contenu, la place du décor, la première action et l’état après clic. Transférer le rôle d’un élément. Un sélecteur d’outils chez un intégrateur peut devenir un sélecteur de dimensions chez un imprimeur.
- **S’il demande une autre ambiance**, définir un sujet central, une matière ou un geste issus du métier. Garder les parties validées. Si plusieurs pistes sont attendues, varier la composition ou le langage des formes, puis expliquer en une phrase ce que chaque piste facilite.
- **S’il manque une donnée**, mettre « À DÉFINIR » dans le brief de travail. Omettre le bloc public correspondant ou utiliser un texte honnête autorisé. Ne pas décider silencieusement du prix, de l’existence d’un client, d’une disponibilité ou d’un droit à une remise.

## 2. Choisir l’ordre par le besoin

| Visiteur | Premier geste | Preuve ou précision à côté | Risque à éviter |
|---|---|---|---|
| Il sait déjà quel produit imprimer | Retrouver son produit puis choisir les spécifications | Photo précise, quantité, format, matière | Imposer une description libre ou un catalogue organisé par procédés internes |
| Il cherche où manger | Voir la carte, les prix, l’adresse ou commander selon le contexte | Photos autorisées, horaires vérifiés, itinéraire | Un grand formulaire de projet avant le menu |
| Il compare des prestataires | Voir une réalisation pertinente ou essayer un résultat | Travail attribué, portée, prix si confirmé, moyen de contact | Une galerie de concepts présentés comme des réalisations |
| Il a déjà un site à refaire | Fournir son URL et dire ce qui gêne | Expliquer ce que l’équipe examinera | Un choix forcé parmi les packs de création |
| Il veut acheter | Examiner le bon produit, sa variante et son coût | Disponibilité et conditions réelles | Le prix d’une autre option ou un faux panier |
| Il évalue une personne | Comprendre son rôle puis examiner son travail | Décision prise, difficulté, résultat et lien vérifiable | Une liste de technologies sans démonstration |

Pour chaque section, écrire en privé la question du visiteur à laquelle elle répond. Supprimer les répétitions. Regrouper les accès qui mènent au même résultat. Pour décider si un contrôle mérite sa place, imaginer le parcours sans lui. Si la personne atteint le même résultat avec les mêmes garanties, le retirer.

## 3. Donner du caractère sans encombrer

- **Photographie ou illustration.** Montrer la bonne personne, l’objet, le geste ou le résultat. Une photo de commerce et un concept illustré sont deux preuves différentes. Ne jamais prêter une illustration à un client réel. Utiliser les ressources autorisées. Sur un portfolio, cadrer la fonctionnalité réellement montrée, choisir une vue lisible et vérifier le sens après recadrage. Ne pas imprimer le même titre et le même bouton dans l’image et dans le HTML.
- **Typographie.** Penser en rôles. Un titre d’ambiance supporte une forme expressive. Une estimation, une option et un message d’erreur exigent une lecture rapide. Regarder les accents, les chiffres, les mots longs, les retours, les descendantes et les petits corps. L’italique du modèle Escale porte une fin de phrase. Il perd sa force sur chaque étiquette.
- **Couleur.** Essayer successivement le fond, la couleur de lecture, l’accent d’action, le papier et un accent secondaire utile. Vérifier aussi l’état sélectionné et le texte dans les contrôles. Tester les thèmes sur le vrai contenu. Si une couleur est rejetée dans un autre projet, ne pas en déduire une proscription pour toutes les marques.
- **Mise en page.** Limiter la largeur de lecture. Rapprocher l’élément de sa légende, le montant de son unité, l’action de ce qu’elle affecte. Donner plus d’air entre deux groupes qu’à l’intérieur d’un groupe. Encadrer des offres quand la comparaison en bénéficie. Varier le rythme entre preuve, comparaison, explication et fin.
- **Iconographie.** Utiliser un même dessin, une même épaisseur optique et une taille cohérente dans une fonction donnée. Vérifier que le pictogramme représente l’action. Retirer les éclairs et étoiles interchangeables qui occupent une case sans expliquer le résultat. Une étoile dans une gravure a une fonction différente.
- **Mouvement.** Répondre là où la personne a cliqué. Préférer un petit changement d’état à un fondu de toute la page. Si un décor bouge, laisser intactes la lecture et les zones de clic. Prévoir le tactile, le clavier, les mouvements réduits, retours rapides et clics rapprochés. Éviter les délais artificiels sur un calcul immédiat.

**Test de substitution.** Masquer la marque, le prix et le bouton. Si le reste pourrait être mis tel quel chez trois concurrents de métiers différents, changer le sujet, l’exemple ou la formulation. Rendre ensuite le bouton visible. Son libellé doit prédire la prochaine action réelle.

## 4. Écrire dans la langue du projet

Un titre annonce un résultat ou un objet précis. La phrase suivante ajoute une information nécessaire. Le bouton donne une action exacte. Employer le même nom dans les raccourcis, la carte, la demande et la confirmation. Adapter « nous » à l’équipe et « je » à une personne lorsque l’identité le justifie. Ni familiarité forcée, ni ton institutionnel automatique. Écarter les slogans interchangeables, le jargon, les superlatifs sans preuve, les tirets décoratifs et les introductions de remplissage.

| Texte faible ou trompeur | Réécriture possible | Condition de justesse |
|---|---|---|
| Nous transformons vos idées en réalité | Nous imprimons vos menus et vos étiquettes à Oran. | Activité et ville attestées |
| Solution avancée | Boutique en ligne · Catalogue, panier et paiement | Ces fonctions font partie de l’offre |
| Profitez d’un SEO de base offert | Design mobile et SEO inclus | L’inclusion et la portée sont validées. Ne pas ajouter « complet » par compensation |
| Découvrez notre expertise | Voir les trois cuisines rénovées | Trois réalisations documentées et accessibles |
| Unlock your potential | When an order arrives, we prepare your invoice. | Le processus décrit est effectivement fourni |
| Submit | Preview my layout / Request a quote | Choisir le verbe selon la prochaine action |
| Erreur de validation | Indiquez une adresse e-mail comme nom@exemple.fr. | Afficher à côté du champ concerné |
| Votre demande a été envoyée | Votre demande est prête à télécharger. | Seul un fichier a été préparé |

Rédiger chaque langue à partir de l’intention. Relire le français à voix haute, du titre à la confirmation. « Qu’aimeriez-vous nous confier ? » invite à décrire une tâche. « Réserver un appel gratuit » annonce l’ouverture du calendrier si la gratuité est confirmée. Vérifier aussi les erreurs, exemples, unités et textes générés. Au changement de langue, conserver le brouillon libre et traduire les éléments proposés par le site.

## 5. Concevoir le parcours de demande

Écrire les états avant les écrans. Pour chaque état, fixer **ce qui reste**, **ce qui change**, **comment revenir** et **quelle observation justifie la suite**.

| État | Ce qui se passe | Invariant |
|---|---|---|
| Repos | Champ et quelques exemples visibles avant le premier clic | Aucune décision technique imposée |
| Exemple | Un intitulé court remplit le champ avec une phrase complète et modifiable | Préserver le texte déjà rédigé. Aucun envoi au clic |
| Saisie | Entrée ajoute une ligne. L’aperçu se recalcule après une pause ou sur « Estimer » | Une modification invalide immédiatement le résultat précédent |
| Attente | Signaler le calcul discrètement dans la commande | Un clic précoce ou répété ne doit jamais ouvrir le contact |
| Résultat | Montrer près de la saisie le périmètre reconnu et la fourchette disponible | Garder la description modifiable. Une précision suffit si elle conditionne réellement le résultat |
| Contact | Après « Continuer », reprendre le récapitulatif et demander la seule donnée manquante | La réception d’un prix ne déclenche pas cette étape |
| Échec | Message court, cause utile et reprise | Le contenu et le focus restent accessibles |
| Réussite | Dire ce que le système a réellement confirmé | Préparé, reçu, planifié, réservé et payé sont des états différents |

### Si une analyse de texte est prévue

- Un exemple repris à l’identique peut suivre une règle déterministe. Dès que le visiteur l’enrichit, analyser toute la demande, y compris les lignes suivantes. La personne décrit son besoin. L’équipe choisit la méthode de traitement dans le respect de l’information et des consentements requis.
- Faire extraire des champs contrôlés. Pour un site, identifier le métier, le résultat voulu, les pages, les actions, la refonte éventuelle et les contraintes. Pour une automatisation, identifier le déclencheur, la source, les outils, les règles, les exceptions, le destinataire et le volume s’il influe sur l’offre. Conserver les inconnues. Traiter les négations, options et changements d’avis.
- Exemple de correspondance. « Nous louons deux chalets, chacun a son calendrier et le paiement se fait sur place. » Garder deux disponibilités, une réservation et le paiement sur place. Ne pas proposer par défaut un encaissement en ligne. Si le texte devient « avec acompte en ligne », répercuter ce changement dans l’aperçu et la demande.
- Quand l’IA intervient, elle identifie les besoins. Le serveur valide les réponses et calcule une fourchette à partir de la grille autorisée. Éviter de facturer deux fois un élément déjà inclus. Garder les devises distinctes. Si la grille ne couvre pas la demande ou si son usage public reste en attente, garder le parcours « Sur devis » prévu.
- Réduire les données envoyées au service distant, garder les clés côté serveur, écarter les coordonnées du texte à analyser quand elles ne servent pas, traiter les résultats comme non fiables et valider les champs avant affichage. Rendre la saisie comme texte. Prévoir un délai maximal, l’annulation, les réponses obsolètes, le double clic et l’absence de fournisseur.
- Pour une demande suivie d’une réservation, préparer le calendrier public en arrière-plan dès la première saisie si la connexion et les règles de confidentialité le permettent. Ne transmettre ni le brouillon ni l’e-mail pendant cette préparation. Enregistrer la demande après l’envoi volontaire, puis ouvrir le calendrier sur place avec l’adresse préremplie. Si le calendrier échoue, garder un accès direct de secours.
- Distinguer détection du formulaire, réponse réseau, réception dans la bonne boîte et réservation effective. Ne tester un envoi externe qu’avec l’autorisation correspondante.

## 6. Doser l’information et terminer

- Rendre immédiatement visibles le prix, la périodicité, le périmètre, les principales limites et le statut d’une simulation. Les détails complémentaires peuvent passer sous un « i » utilisable au survol, au clic, au clavier et au toucher. Aucun lien essentiel uniquement au survol.
- Dans une carte, distinguer « à partir de », prix fixe, coût ponctuel et coût récurrent. Quand le propriétaire demande une remise en gardant le prix affiché, vérifier le montant de référence, le moment d’application et les exclusions. Une offre limitée ne permet pas de fabriquer un compte à rebours.
- Donner un libellé clair au suivi et montrer ce que couvre le temps inclus. Séparer l’hébergement, les corrections incluses après livraison et la maintenance facultative. L’existence de l’un ne prouve pas celle des autres.
- Clore avec les dernières objections réelles, une action encore accessible, les liens utiles et une signature graphique cohérente. Refermer le contenu long qui n’a pas à occuper l’écran d’emblée. Ne pas cacher les obligations de lecture ou de choix du projet.
- Vérifier le parcours sur le téléphone comme un usage autonome, avec moins de largeur, des doigts, un clavier, des messages plus longs et des gestes de retour. Donner des dimensions aux médias et charger d’abord les ressources réellement critiques. Vérifier le vrai premier rendu avant de réduire la qualité de quoi que ce soit.

---

# FICHIER : references/boutiques.md

# Vendre sans compliquer

Ces règles viennent de deux boutiques travaillées les 24 et 25 décembre 2026, une de PC et une d’objets de jeu. Elles complètent la [méthode générale](conception.md) et la [direction artistique](direction-artistique.md). Les montants cités sont des exemples de présentation. Ne jamais les reprendre comme tarifs.

## 1. Nommer ce qu’on vend

Une personne qui n’y connaît rien doit comprendre du premier coup. Employer un ou deux mots simples et professionnels. Ne pas ajouter de phrase pour justifier.

| Refusé | Retenu | Pourquoi cela fonctionne |
|---|---|---|
| « Prêt à l’emploi », « Clé en main » | « Montage seul », « Montage + Windows », « Montage + installation à domicile » | Chaque nom dit ce qu’on reçoit en plus du précédent |
| Des onglets pour passer d’une offre à l’autre | Les trois offres côte à côte, un bouton chacune | On compare sans rien ouvrir |
| « 20 € » seul sur une carte cadeau | « Carte 20 € » et « 6 500 DA » côte à côte | On distingue ce qu’on reçoit de ce qu’on paie |

## 2. Afficher des prix crédibles

- Écrire dans la monnaie du client. Adapter aussi les villes, la livraison et les conditions au pays.
- Chercher les prix pratiqués sur place avant de proposer un tarif d’exemple. Des montants trop hauts ont été refusés tout de suite. Sans source, écrire « À DÉFINIR » dans les notes et le signaler.
- Garder un prix barré seulement si l’ancien prix a existé.
- Rassembler produits, prix et coordonnées dans un seul fichier. Une correction se répercute partout.

## 3. Garder le panier le plus court possible

Le panier montre les articles, le total et un bouton. Le propriétaire a refusé la jauge de progression, les boutons moins et plus, et les listes de suggestions. Trop d’éléments cachent le paiement.

**Proposer un ajout.** Il veut des ventes complémentaires, avec une limite pour rester crédible.

1. Répondre à la question « pourquoi je l’ajouterais ? ». Un avantage réel et visible, par exemple un article à prix réduit.
2. Une proposition à la fois, une seule fois par commande. Refusée ou retirée, elle ne revient pas.
3. Ensuite, au plus une option utile, comme passer en priorité. Puis plus rien.

Le total se met à jour sans surprise. Une seule remise s’applique si elles ne se cumulent pas, et la page le montre. Un seul bouton fort par écran. Les autres actions sont des liens.

## 4. Demander un e-mail contre une remise

Une fenêtre après dix secondes a été demandée pour une boutique. Sur les sites de service, l’ouverture automatique a été rejetée. Ne pas la proposer par défaut. Si le propriétaire la demande :

- l’ouvrir une fois, jamais pendant la saisie ni le paiement ;
- un titre, un champ, un bouton et une croix facile à toucher ;
- retenir la fermeture pour les visites suivantes ;
- dire à quoi sert l’adresse et sur quoi porte la remise ;
- afficher la confirmation seulement si la remise est vraiment active, et signaler au propriétaire quand les adresses ne sont encore reçues nulle part.

## 5. Créer un compte et se connecter

Un seul écran calme et centré. Nom, e-mail, mot de passe, un bouton. Se connecter en demande encore moins. Une version en trois étapes avec une grande image à côté a été jugée horrible.

Demander le téléphone avec l’adresse de livraison, au moment où il sert. Confirmer clairement chaque geste, y compris la suppression du compte. Permettre d’acheter sans compte si le projet l’accepte.

## 6. Adapter au téléphone

- Une page, une chose. De gros boutons et un bas de page minuscule.
- Prix et bouton d’achat visibles dès l’arrivée sur une fiche.
- Une barre de navigation en bas avec quatre entrées au plus, si le site a plusieurs rayons.
- Le détail d’une option s’affiche juste au-dessus d’elle, là où l’on regarde.

Pour les débordements et le clavier, utiliser aussi le skill `responsive-mobile-ui` s’il est installé.

## 7. Montrer les produits

- Images nettes à la taille affichée. Garder l’original et une version agrandie propre. Une image petite et floue se voit immédiatement sur un écran plein.
- Utiliser les vrais visuels des produits. Ne pas les redessiner. Vérifier le droit d’utiliser un logo ou un personnage avant la mise en ligne.
- Quand une image manque, fournir au propriétaire la description à générer si c’est sa façon de travailler, et garder un emplacement propre en attendant.
- Un personnage ou une mascotte a une place précise. Entier, centré, sur la page où il représente quelque chose.

## 8. Avant d’ouvrir

Pages de livraison, retours, garantie, conditions et contact, en style sobre et réaliste. Les faire relire selon le droit du pays. Société, téléphone, paiement et envoi des e-mails restent signalés comme fictifs ou non branchés tant qu’ils le sont. Garder hors du site tout fichier privé, par exemple la correspondance entre un article et son propriétaire.

---

# FICHIER : references/verification.md

# Vérifier un site avant de le livrer

Cette grille décrit des essais à faire. Aucun résultat n’est acquis. Choisir les cas applicables au brief et aux éléments touchés. Pour une correction ciblée, rejouer aussi le parcours qui mène au composant et celui qui en sort. Ne pas ajouter une fonctionnalité pour satisfaire la grille.

## 1. Tester l’arrivée et la continuité du geste

| Essai | Ce qu’on doit pouvoir constater |
| --- | --- |
| Ouvrir une fenêtre neuve, attendre, puis faire défiler la page et revenir en haut. | Aucune demande de contact ne surgit. L’action principale est identifiable sans fermer de panneau. Le clavier mobile reste fermé jusqu’à une action volontaire. |
| Cliquer sur chaque action du premier écran, dont les variantes de devis et de reprise d’un projet existant, si présentes. | Le bon mode s’ouvre à portée de vue. Le visiteur garde le contexte. Un lien annoncé comme navigation mène à la section ou à la destination annoncée. |
| Choisir un exemple depuis l’écran initial. Ajouter une ligne avec Entrée. Cliquer aussitôt sur « Estimer », puis deux fois pendant le calcul. | La phrase demeure modifiable. Le prix apparaît près du champ. L’e-mail attend une action distincte. Annuler le contact restitue le brouillon. |
| Aller jusqu’au bas de page et utiliser la dernière action. | La FAQ se replie et se rouvre. Le dernier appel à l’action permet de continuer. Les liens de contact, de confidentialité et de retour aboutissent. Un brouillon existant reste récupérable. |

## 2. Mettre à l’épreuve un aperçu ou un devis

Adapter les entrées au métier. Vérifier les différences entre deux résultats, même si chacun paraît convaincant pris isolément.

- **Entrée vide ou incohérente.** Tester des espaces puis `sdqdqs`. L’interface indique à proximité ce qu’il faut préciser. Aucun devis personnalisé ni plan inventé. Essayer ensuite une demande courte valide comme « Relancer les impayés » pour déceler un filtre fondé uniquement sur la longueur.
- **Deux besoins simultanés.** Pour un loueur, saisir « Réserver un chalet et payer un acompte ». La proposition traite les deux besoins ou indique lequel reste à préciser. Remplacer « payer un acompte » par « payer sur place ». Vérifier que l’ancien paiement en ligne disparaît aussi du récapitulatif.
- **Exemple enrichi.** Demander une réponse aux clients sur le suivi des commandes, puis ajouter sur une seconde ligne « Inscrire les détails dans Google Sheets et programmer un rappel ». Vérifier les trois résultats et la fourchette selon la grille. Ajouter « finalement sans rappel ». Seul le rappel disparaît. Rejouer en anglais, avec une faute et avec un tableur utilisé en lecture seule.
- **Cas d’un autre métier.** Pour un atelier, passer de « Réparer deux chaises » à « Réparer deux chaises et les récupérer chez moi ». La collecte doit apparaître dans la demande ou faire l’objet d’une précision. Aucun supplément sans tarif établi.
- **Réponse tardive.** En simulation locale, ralentir la première réponse et corriger la demande. Une réponse ancienne ne doit jamais écraser la correction. Une attente discrète reste dans la zone d’action. Si la saisie est bloquée pendant le traitement, vérifier sa restitution à la fin.
- **Service indisponible.** Simuler un délai dépassé ou une réponse invalide. L’attente prend fin, le brouillon reste intact et une nouvelle tentative est possible. Si un aperçu local prend le relais, son origine et ses limites restent compréhensibles.
- **Dernier clic.** Avec le réseau sortant neutralisé et une destination simulée, essayer une adresse invalide, un double clic, un échec puis une réussite. Vérifier l’erreur au bon champ et la confirmation après réussite. Comparer l’envoi simulé au dernier aperçu.
- **Calendrier intégré.** Vérifier que son chargement anticipé ne contient ni description ni adresse. Simuler l’enregistrement puis l’ouverture avec l’e-mail prérempli. Fermer sans réserver. La demande reste enregistrée une fois, sans confirmation de rendez-vous. Tester aussi le lien de secours.

## 3. Contrôler la mise en page et les détails

Prendre au moins une largeur de téléphone étroit et une largeur de bureau. Ajouter le point où les colonnes se réorganisent, juste avant et juste après. À défaut de cible connue, essayer 320, 390 et 1440 px comme repères. Tester aussi le zoom à 200 % et les libellés les plus longs dans les langues disponibles.

1. **Premier rendu.** Enregistrer un rechargement à cache froid, puis un autre après changement de palette. Comparer les premières images visibles au rendu stable. Repérer le titre qui saute, le bouton qui se déplace, le décor qui masque le texte et la mauvaise couleur affichée un instant. Vérifier que le choix persiste quand cette option est prévue.
2. **Lecture en mouvement.** Survoler le décor, puis activer la réduction des animations. Le texte et les actions restent lisibles. Une animation désactivée ne laisse aucun contenu caché.
3. **Sélection et saisie.** Sélectionner du texte sur fond clair, sur l’aplat principal, sur l’offre mise en avant et dans les champs. Vérifier le contraste de chaque sélection. Sur Windows, contrôler séparément le pointeur de souris, sa forme au survol du texte et le trait clignotant au point d’insertion. Une capture sans pointeur ne valide pas les trois.
4. **Clavier et tactile.** Parcourir les contrôles avec Tab et Maj + Tab. Ouvrir une aide au clavier et au toucher, vérifier ses bords sur petit écran, la fermer puis reprendre au bon endroit. Contrôler le focus après une erreur. Vérifier avec le clavier virtuel ouvert que la correction et l’action suivante restent accessibles.
5. **Comparaison des offres.** À chaque largeur, rattacher sans ambiguïté le prix, sa périodicité, ce qui est inclus et le bouton à la bonne offre. Refermer toutes les aides. Une condition qui change la décision d’achat doit rester visible. Vérifier que les montants et conditions concordent entre carte, aperçu et demande.
6. **Dernier écran.** Déplier la plus longue réponse de FAQ, ouvrir l’information de confidentialité puis revenir. Aucun texte tronqué, recouvrement, défilement horizontal accidentel ou bouton hors écran.

## 4. Contrôler les repères chiffrés

Mesurer sur la page rendue. Ces seuils servent à repérer un défaut, pas à déclarer un site conforme.

| Point | Repère | Origine |
|---|---|---|
| Contraste du texte | 4,5:1 au moins. 3:1 pour un grand texte, soit 24 px ou 18,7 px en gras | WCAG 2.2, niveau AA |
| Contraste des bordures de champ, icônes utiles et focus | 3:1 au moins avec ce qui les entoure | WCAG 2.2, niveau AA |
| Taille des zones à toucher | 44 px de côté visés. Jamais sous 24 px sans espace autour | Confort tactile, minimum WCAG 2.2 AA |
| Texte des champs sur téléphone | 16 px au moins, sinon l’iPhone agrandit la page à la saisie | Comportement de Safari |
| Affichage du sujet principal (LCP) | 2,5 s au plus | Core Web Vitals |
| Réponse à une action (INP) | 200 ms au plus | Core Web Vitals |
| Déplacements pendant le chargement (CLS) | 0,1 au plus | Core Web Vitals |
| Poids de l’image du premier écran | Viser moins de 300 Ko, à la taille réellement affichée | Objectif de travail |
| Longueur des lignes de lecture | 45 à 75 caractères | Usage typographique |
| Largeur minimale | 320 px sans défilement horizontal, et texte lisible à 200 % | WCAG 2.2, niveau AA |
| Mouvement automatique de plus de 5 s | Une façon de l’arrêter, et arrêt si la réduction des mouvements est active | WCAG 2.2, niveau A |

- **Fonds colorés ou qui changent.** Mesurer le contraste sur chaque couleur possible, y compris la plus claire. Un texte blanc lisible sur bleu peut disparaître sur jaune.
- **Grand écran.** Ajouter environ 2560 × 1160 px aux largeurs de la section 3. Un écran large et peu haut révèle d’autres défauts. Vérifier que le texte grandit et que le bouton reste visible sans défiler.
- **Charge au repos.** Laisser la page ouverte sans y toucher. Le processeur et la carte graphique doivent redescendre. Animer de préférence `transform` et `opacity`, et arrêter ce qui sort de l’écran.
- **Mesure locale.** Une mesure faite sur ce PC ne vaut pas une mesure sur un téléphone d’entrée de gamme en 4G. Le préciser dans le compte rendu.

## 5. Vérifier la réutilisation

Sur une copie, remplacer marque, couleur, métier et exemple. Masquer le logo et relire le premier écran. Peut-on dire qui propose quoi, pour qui et ce que le clic va produire ? L’intérêt d’une référence doit rester perceptible dans les éléments demandés, même après ce changement.

Chercher les restes de l’ancien projet dans les titres, textes alternatifs, exemples, réponses de secours, devis, liens, destinataires, métadonnées et scripts. Vérifier aussi les autres langues. Supprimer de la copie toute destination héritée sans autorisation. Distinguer les démonstrations des projets livrés. Une réalisation sans preuve reste à confirmer.

## 6. Rendre compte des résultats

Comparer en local le mode d’essai et le mode public sur une saisie libre et sur un exemple suggéré. Contrôler l’autorisation de la grille, les dépendances externes, les variantes de langue et l’absence d’anciens contrôles. Signaler tout écart avant la publication. Ne jamais exposer les clés.

Pour chaque point important, consigner **cas testé · environnement · observation · verdict**. Employer « vérifié », « échec », « non testé » ou « hors périmètre ». Distinguer simulation, lecture du code et manipulation réelle. Une simulation de formulaire ne prouve pas la réception en production.

Corriger dans le périmètre autorisé, rejouer le cas en défaut et vérifier les usages voisins. Signaler en premier tout risque de mauvaise destination, prix erroné, perte de saisie, fausse confirmation ou action inaccessible. Si un blocage demeure, préciser ce qui reste utilisable et la vérification manquante.

---

# FICHIER : references/remarques.md

# Remarques réelles, leur portée et leur traduction

Ce registre conserve des remarques de propriétaires sur des sites de service, puis sur deux boutiques, en section 6. Pour reproduire le style de la première série, suivre la [recette](famille-editoriale.md). Les premières versions expliquent certains choix abandonnés depuis. Les formulations de la première colonne sont des **reformulations**, sauf les courts extraits entre guillemets.

**Motif dit** reprend une raison exprimée. **Constat** décrit la capture ou le comportement. **Interprétation** propose un sens de travail et reste révisable. **Non précisé** interdit d’inventer la raison. La dernière colonne donne une réponse concrète, puis un moyen de la reconnaître. Une solution présente dans le code ne prouve pas que la personne en a approuvé chaque détail.

## Repères dans les mots du propriétaire

Ces formulations servent à reconnaître une demande similaire. Ne pas les réutiliser dans le texte d’un site client.

| Formulation | Ce qu’elle permet de décider |
|---|---|
| « Pas exact, juste l’idée » | Prendre l’effet de la référence. Le sujet et la composition peuvent changer. |
| « Flemme de venir ici confirmer chaque étape » | Enlever la répétition de l’étape. Conserver la maîtrise du dernier envoi. |
| « Ça m’agresse dès que je rentre » | Tester la toute première visite, sans action préalable. |
| « Même là, partout » | Chercher les autres surfaces où le même défaut se produit. |
| « Ça me rend pas crédible » | Rejouer l’exemple absurde de la capture et regarder ce que la réponse prétend savoir. |
| « C’est trop direct, le truc de l’IA » | Réduire la place du signal d’attente et le garder dans la barre. |
| « C’est très bien, j’adore, mais pousse un peu plus l’idée » | Conserver l’aperçu intégré. L’extension fonctionnelle reste un choix de conception à expliquer. |
| « Ce qu’on a construit d’abord » | Donner la priorité aux projets déjà réalisés s’ils sont attestés. |
| « Et parle en nous » | Pour une équipe, relire aussi les messages automatiques et les confirmations. |
| « Pourquoi “basique” ? » | Retirer la qualification ajoutée sans demande. Le rejet du mot est certain. Le motif exact ne l’est pas. |
| « Sans compromettre la qualité » | Vérifier le premier rendu avec les vraies polices et les visuels à leur résolution utile. |

## 1. Lire une référence

| Demande ou rejet | Ce qu’on sait | Comment agir et vérifier |
|---|---|---|
| Un arrière-plan qui attire l’œil, éventuellement avec un personnage | **Dit**. Le personnage est facultatif. | Chercher une silhouette ou un geste qui raconte le métier. Masquer temporairement le sujet et vérifier que le titre et l’outil se suffisent. |
| Figure penchée sur son travail en trame, « juste l’idée » | **Constat**. La seconde capture précise le traitement. Le portrait littéral précédent était rejeté. | Extraire silhouette, points, clair-obscur et intégration au fond. Ne recopier ni la pose exacte ni les coordonnées de l’image. |
| Donner à un second site une ambiance plus chaude et le rapprocher du premier | **Dit**. La parenté compte surtout en haut. | Conserver les proportions du titre, le champ, la flèche et les raccourcis. Remplacer la palette, le sujet et l’action métier. Comparer les deux versions à la même largeur. |
| La structure et les couleurs plaisent, l’ensemble peut progresser | **Constat**. Approbation partielle, limitée à ces axes. | Geler ces axes, améliorer lecture, texte ou interaction. Vérifier les zones voisines avant de livrer. Aucun changement global de thème par réflexe. |
| La police et les icônes de l’aperçu font « AI slop » | **Constat**. Sur CET aperçu, grand titre décoratif, éclair, étincelles et coche reliés en trois cases. Aucune police universellement bannie n’est nommée. | La liste numérotée appartenait au premier essai. Le résumé actuel tient dans la barre. Conserver le contraste éditorial dans le hero. Masquer chaque icône pour juger ce qu’elle apportait. |
| Changer le logo et choisir une piste | **Non précisé**. | Proposer des silhouettes vraiment différentes et tester petit format et monochrome. Ne pas déduire d’un ancien logo un goût pour une lettre ou une forme. |
| « On dira un fichier excel » sur la fin de page | **Constat**. La capture montre des lignes, un formulaire étiré, des colonnes et des détails juridiques ouverts. La cause unique n’est pas connue. | Repartir de la référence qu’il nomme. Refaire le rythme de la FAQ et le dernier geste graphique. Revoir le rendu depuis la section précédente jusqu’au dernier pixel. Ne pas interdire les grilles de prix, demandées ailleurs. |

## 2. De l’arrivée au contact

| Demande ou rejet | Ce qu’on sait | Comment agir et vérifier |
|---|---|---|
| Limiter les choix proposés au client | **Motif dit**. Chaque décision superflue ajoute de la friction. | Trancher les détails techniques. Pour chaque question restante, nommer la conséquence concrète pour le visiteur. Préserver son accord avant tout engagement. |
| Une barre centrale où raconter son besoin | **Dit**. Le visiteur part de son idée. | Montrer les exemples au repos. Chaque raccourci remplit le champ avec une phrase complète et modifiable. Vérifier qu’aucun ne déclenche un envoi. |
| Un aperçu suffit | **Dit**. L’e-mail apparaissait avant le prix et la deuxième partie du texte était oubliée. | Afficher une fourchette avant le contact. Ajouter une ligne, puis retirer un élément. Contrôler que le résumé et le prix changent ensemble. |
| Repasser par une page de vérification semble archaïque | **Motif dit**. Lassitude de confirmer chaque étape. | Conserver le besoin, donner un résultat puis demander la donnée manquante. Compter les fois où le même renseignement ou accord est redemandé. Préserver l’action délibérée de l’envoi. |
| Supprimer le formulaire qui apparaît dès l’arrivée | **Motif dit**. L’ouverture est ressentie comme agressive. | Essayer URL nue, actualisation, retour et navigation sans interaction. Aucun voile, blocage, vol de focus ni clavier mobile à l’arrivée. |
| « Pas de pop up comme ça » sur le concept de site | **Constat**. Le rejet porte sur une maquette en fenêtre devant un fond flou. | Dans le parcours simplifié, le prix reste dans la barre. Seuls le contact et la réservation s’ouvrent sur demande. |
| Refonte ou devis depuis le hero renvoie vers le bas | **Dit**. Ce déplacement précis est rejeté. | Afficher localement le mode refonte avec URL, ou l’étape devis. Un seul formulaire peut être déplacé dans le contexte cliqué. Annuler restaure le déclencheur et la saisie. Un lien explicite « Voir les projets » peut naviguer. |
| La refonte est trop discrète | **Dit**. Il faut qu’on la trouve mieux. Sa position exacte n’est pas universelle. | Si la refonte est proposée, l’identifier clairement dans les offres et adapter le formulaire. Un visiteur ayant déjà un site doit se reconnaître sans lire la page entière. |
| Ancien lien vers le service voisin | **Évolution**. Les raccourcis concurrents ont ensuite été retirés du premier écran. | Si un renvoi reste utile ailleurs, le distinguer de l’action principale. |
| « Même » barre et même logique de compréhension | **Interprétation**. Les services partagent la manière de demander. Leurs informations sont différentes. | Même séquence de saisie, attente, résultat, édition et contact. Pour une automatisation extraire outils et résultat, pour un site extraire activité, pages et actions. Tester les deux indépendamment. |
| Les erreurs système sont à personnaliser | **Constat**. Une bulle Windows en français apparaît sur une page anglaise. | Brancher la validation locale avant de désactiver les bulles natives. Associer une consigne courte au bon champ, focaliser la première erreur. Tester champ vide, adresse mal formée, correction et nouvel envoi. |
| Ne pas afficher la boîte du propriétaire | **Dit**. La demande va vers le formulaire, puis l’équipe reprend la main. | Séparer adresse du visiteur et destination de réception. Tester la destination autorisée. Ne pas lancer la création d’un workflow, une facturation ou une prise de rendez-vous au simple aperçu. |

## 3. Crédibilité du résultat et qualité des états

| Demande ou rejet | Ce qu’on sait | Comment agir et vérifier |
|---|---|---|
| Une suite de lettres produit un plan sur mesure et un prix | **Motif dit**. « Ça me rend pas crédible ». | Essayer `sdqdqs`. Aucun devis ni liste d’étapes génériques. Poser une question liée à ce qui manque. Accepter aussi les réponses très courtes mais pertinentes dans ce métier. |
| Petits points discrets pendant l’analyse | **Dit**. L’indication trop voyante et le fait de sortir de la barre sont rejetés. | Remplacer le glyphe de la flèche dans son espace réservé, annoncer l’état sans relire le texte. Une animation locale suffit. Aucun panneau « l’IA réfléchit ». |
| Prévoir aussi l’absence d’IA | **Dit**. Une brève attente est évoquée, la formulation de l’indisponibilité est laissée ouverte. | Pour une démo volontaire, signaler son périmètre. En production répondre directement pour un cas local. En panne, garder le texte et proposer une revue ou une règle locale fiable. Jamais de promesse d’analyse distante fictive. |
| « C’est très bien j’adore mais pousse un peu plus l’idée » | **Constat**. Le concept sous la barre pour un chalet est apprécié. Le texte ajoute un paiement. La fonctionnalité exacte souhaitée ensuite n’est pas explicitée. | **Proposition**. Faire varier l’aperçu avec les choix. Dates, prix et paiement doivent être repris dans le récapitulatif ou marqués à clarifier. Changer une option puis contrôler l’aperçu et la demande. |
| Évaluer les demandes complexes sans exagérer | **Dit**. Tarifs accessibles et critères explicites. Le fournisseur cité est propre au projet. | Distinguer modèle connu, adaptation, intégration nouvelle et incertitude. Lier les suppléments aux contraintes constatées. Une règle côté serveur borne le résultat. L’équipe confirme le devis final. |
| Conserver la couleur après une actualisation | **Dit**. La perte du choix apparaît au rechargement. | Si une palette est proposée, lire la valeur autorisée avant le premier rendu et garder un thème par défaut en cas d’échec. Recharger, revenir par l’historique et essayer stockage bloqué. |
| Les éléments se mettent en place à vue | **Motif dit**. Le déplacement initial se voit et dégrade le rendu. La qualité doit être préservée. | Réserver les dimensions, charger les polices utiles, contrôler le cadrage initial. Observer à froid et à chaud. Éviter d’occulter toute la page en attendant les scripts. |
| Clic façon Apple, modification légère | **Non précisé**. Aucun modèle de pointeur ni effet sonore exact n’est établi. | La solution observée emploie des pointeurs contrastés et un retour de clic discret. Tester les états repos, lien et édition. Ne pas en déduire un thème Apple complet ou du son. |
| Curseur blanc invisible sur blanc, « même là partout » | **Motif dit**. Impossible de le voir pendant l’édition, y compris dans la demande secondaire. | Distinguer pointeur en I, point d’insertion et sélection. I bicolore, caret contrasté, repli système. Vérifier champ principal, email, URL, fenêtres, récapitulatif et champs ajoutés ensuite. |
| Sur bleu ou orange, sélectionner en blanc | **Motif dit**. La couleur de sélection se confond avec le support. | Sélection claire et texte foncé sur aplat, sélection colorée et texte clair sur papier. Réinitialiser dans les zones blanches imbriquées. Vérifier aussi la carte centrale et le pied. |

## 4. Ordre, rédaction et valeur

| Demande ou rejet | Ce qu’on sait | Comment agir et vérifier |
|---|---|---|
| Catégories de sites incompréhensibles | **Dit**. Demande de simplicité maximale. | Regrouper par ce que le client fera. Montrer ses projets, présenter son activité, réserver, vendre. Distinguer la finalité du nombre de pages. Garder un chemin pour les cas mixtes. |
| Mettre les réalisations d’abord | **Dit**. Les projets déjà réalisés ont priorité. | Montrer un résultat qui parle au public visé. Identifier les produits du studio, les démonstrations et les travaux clients autorisés. Vérifier la fraîcheur et le cadrage des captures. |
| Trop de texte en marge des offres | **Dit**. Les précisions courtes sont souhaitées sous un « i » au survol, notamment pour le suivi. | Donner aussi accès au focus et au toucher, permettre Échap, garder le contenu lisible au survol. Le coût récurrent, les limites décisives et les consentements restent visibles. |
| Retirer le « i » près de la confidentialité | **Dit, exception ultérieure**. La petite phrase près de l’email peut rester écrite. | Afficher l’usage réel de l’email et un accès aux détails. Vérifier l’exactitude de la phrase vis-à-vis du traitement réel des données. |
| « Parle en nous » | **Dit pour les sites du studio**. | Écrire depuis l’équipe, employer le même vocabulaire de l’offre à la confirmation. Sur un portfolio individuel, vérifier la voix attendue. |
| Les prix et les sites proposés se lisent mal | **Constat**. Ancienne présentation surtout descriptive, sans prix saillants. | Une offre identifiable, un montant et son unité proches, les inclusions et une action liée. Encadrer ce qui se compare. Regarder la page à distance puis au téléphone. |
| L’inclusion du mobile et du SEO mérite plus de place | **Dit**. Le rejet de « basic » est explicite. | Sur ce projet, « Mobile design & SEO » puis la portée de l’inclusion. Conserver ce bénéfice lisible. Éviter « basique », « avancé » ou « complet » sans définition validée. Aucun classement garanti. |
| Hébergement comme une assurance, « care ou jsp » | **Interprétation appuyée par le code**. L’idée est un accompagnement continu. | « Hosting & Care » désigne hébergement et suivi. Délimiter ce bloc, indiquer option, coût mensuel, temps inclus et report éventuel. Ne pas promettre une couverture contractuelle non fournie. |
| Ancienne offre limitée | **Évolution**. La remise et l’urgence ont disparu du parcours simplifié. | Garder le tarif de départ et les frais séparés quand ils sont vérifiés. Une ancienne capture ne justifie aucune promotion. |
| Reprendre la FAQ et la signature | **Évolution**. L’ancienne composition comportait un grand mot tramé. La version compacte donne accès à la FAQ et aux mentions en pied de page. | Vérifier quelle version sert de référence. Sur mobile, tester le retour depuis une réponse ouverte. |

## 5. Ce qui appartient au projet

- Deux sites d’une même famille gardent des dépôts, des formulaires, une mesure et une publication distincts. La parenté de design n’autorise pas à héberger l’un dans l’autre. Ne pas publier sur simple annonce de mise en ligne.
- Le bilinguisme, les guides, la réservation externe et la mesure se décident projet par projet. Un nombre d’articles, un prestataire, une durée ou une devise ne sont pas des critères de design.
- Une fonction seulement évoquée n’établit ni livraison ni engagement commercial.
- Un mot isolé, une piste de logo sans légende ou une capture d’un tarif antérieur ne suffisent pas à inventer une spécification. S’appuyer sur l’usage démontré. Si le détail engage, préciser « À DÉFINIR » dans le dossier de travail.
- Prendre en parallèle les sujets indépendants. Garder l’ordre des dépendances, respecter les décisions déjà prises et regrouper les vrais blocages.

## 6. Deux boutiques

Une boutique de PC et une boutique d’objets de jeu. Les verdicts portent sur ces projets. La [direction artistique](direction-artistique.md) et les [règles de boutique](boutiques.md) en tirent la méthode réutilisable.

| Demande ou rejet | Ce qu’on sait | Comment agir et vérifier |
|---|---|---|
| « On dirait du AI slop », détails et animations pas soignés | **Motif dit**. Les règles du skill ont été appliquées comme des briques. La police et les textes sont cités en premier. | Repartir d’une idée, pas d’une liste de sections. Passer la grille de contrôle sur une capture réelle. |
| Motifs pas originaux, titres passe-partout, motif du pied de page | **Dit**. Il ne veut plus les voir. | Supprimer tout motif sans lien avec le produit. Relire chaque titre hors contexte. S’il convient à un concurrent, le réécrire. |
| Nouvelle version au thème de strates | **Dit**. Refusée et retirée aussitôt. L’élément exact n’est pas précisé. | Ne pas habiller une page classique. Changer l’idée et la composition. |
| Deux versions séparées pour comparer | **Dit**. La salle éteinte a été retenue largement. | Préparer deux idées complètes dans deux dossiers. Garder la version écartée sans la modifier. |
| Boutique de jeu blanche et minimaliste | **Dit**. Elle ne ressemble pas à un site de jeu vidéo. | Utiliser les couleurs et les codes que les joueurs connaissent. Garder la simplicité du parcours. |
| La couleur de l’objet remplit l’écran | **Validé**. « J’adore ». | Changer le fond, le nom, le prix et l’objet ensemble. Contrôler le contraste sur chaque couleur. |
| La pièce doit s’éclairer en entier | **Dit**. Une petite lumière sur la pièce ne suffisait pas. | Détourer la vraie forme, ajouter un halo autour et assombrir le reste. |
| Images mal découpées ou floues | **Constat**. Repérées immédiatement sur ses captures. | Zoomer sur les bords, sur fond sombre et clair. Vérifier la définition à la taille affichée. |
| Page de compte trop immersive | **Motif dit**. Pas pratique pour saisir ses informations. | Un écran sobre, un bouton. Réserver les effets aux produits. |
| Rien ne se passe quand on crée ou supprime un compte | **Motif dit**. On ne comprend pas ce qui a été fait. | Une réponse visible et une phrase courte après chaque geste. Viser une personne peu à l’aise avec un ordinateur. |
| Son avec bouton pour le couper | **Dit**. Il l’avait accepté, puis l’a trouvé amateur. | Aucun son par défaut. |
| « Personne ne va comprendre » sur les noms d’offres | **Motif dit**. | Décrire ce qu’on reçoit. Faire relire à quelqu’un d’extérieur au métier. |
| Panier trop compliqué | **Motif dit**. Trop d’éléments. | Articles, total, un bouton. Une seule proposition, avec un avantage réel, puis plus rien. |
| Fenêtre e-mail après dix secondes | **Dit pour cette boutique**. Contraire à la règle des sites de service. | L’appliquer seulement sur demande. Voir [la section dédiée](boutiques.md). |
| Le site ralentit l’ordinateur | **Constat**. Un rendu 3D occupait presque toute la carte graphique. | Préférer images et transitions légères. Annoncer la charge avant un effet lourd. Mesurer la page au repos. |
| Version claire « style Apple » et version très dépouillée | **Demandé**. Aucun verdict noté. | Ne pas en déduire une préférence pour le clair ou le sombre. |

---

# FICHIER : references/famille-editoriale.md

# Recomposer la famille éditoriale

Cette recette décrit le style dont vient le modèle Escale, appliqué à deux sites de service. Dans la version froide, le visiteur confie une tâche. Dans la version chaude, il commande un site. Le modèle Escale conserve sa propre composition pour les demandes qui s’y réfèrent expressément.

**Ce qui fait reconnaître la famille** tient à la phrase en deux temps, au dessin tramé sur les bords et au champ central. Le regard doit atteindre le champ avant de se perdre dans le décor. Atténuer le côté le plus dense et vérifier l’équilibre sur téléphone.

**Ce qui peut changer** comprend la teinte, le sujet, le côté du décor, la typographie exacte, l’outil, le nombre de sections et les dimensions. Pour une nouvelle identité, choisir un motif lié au travail du client et un verbe que son visiteur peut réellement exécuter. Sur un site de tirage photo, par exemple, une feuille qui passe entre deux rouleaux peut encadrer un sélecteur de format.

## 1. Régler le papier, l’encre et la taille du texte

| Rôle | Version froide | Version chaude |
|---|---|---|
| Aplat du premier écran et accent des actions | Bleu `#2027e8` | Terre cuite `#bc3a11` |
| Papier principal et encre | `#f4f2ec` et `#0d0e18` | `#faf4e8` et `#261c14` |
| Italique clair sur aplat | `#f6dfb8` | `#ffe2af` |
| Surface de saisie | Fond blanc, montant en bleu | Fond blanc, montant en terre cuite |

- Les deux compositions utilisent Instrument Serif droit et italique en graisse 400. Pour le grand titre, former deux groupes de sens. La seconde partie en italique concentre la couleur claire. En dessous, sur papier, l’italique prend l’accent foncé.
- Geist sert aux textes courants, aux commandes et aux champs. Garder les mentions discrètes et les chiffres faciles à lire. Se passer de sous-titre si le champ et les exemples suffisent à expliquer l’action.
- Pour remplacer une fonte, comparer la largeur de la ligne longue, l’encombrement des capitales et les jambages de l’italique. Refaire le réglage en français. Une fonte de secours de largeur voisine limite le déplacement du champ au chargement.
- Charger en priorité le motif d’ouverture et les graisses réellement visibles. Donner aux images et canevas un rapport de côtés réservé avant le décodage. Déclarer ces priorités dans la tête de `index.html`.

## 2. Composer le premier écran sur ordinateur

1. Installer un aplat pleine largeur. Sur un grand écran, viser une hauteur minimale équivalente à la fenêtre, bornée entre 680 et 1 040 px. Le conteneur doit grandir quand le visiteur développe son aperçu.
2. En haut, aligner le signe et le nom du studio à gauche, le changement de langue à droite. Laisser le champ porter l’action principale.
3. Centrer le titre et l’outil sur l’axe de la fenêtre. Les deux lignes du titre se répondent. La première exprime la demande du visiteur. La seconde indique ce que le studio prend en charge.
4. Donner à la saisie une surface blanche avec un liseré translucide et une ombre diffuse. Commencer avec deux lignes. À mesure que le texte s’allonge, adapter la hauteur en conservant l’accès au bouton. Placer l’estimation à gauche et l’action à droite.
5. Afficher trois exemples courts au repos. Sous le champ, une promesse courte peut rassurer, par exemple voir le résultat avant de payer. Une condition commerciale de ce type doit être confirmée par le projet.

Point de départ CSS à adapter aux mots choisis.

```css
:root { --serif: "Instrument Serif", Georgia, serif; --ink: #261c14; --accent: #bc3a11; }
.cover {
  min-height: clamp(42.5rem, 100svh, 65rem); isolation: isolate; position: relative;
  background: var(--accent); color: white; text-align: center;
}
.cover h1 {
  font: 400 clamp(4.25rem, min(8.35vw, 14svh), 8.75rem)/.9 var(--serif);
  letter-spacing: -.025em; text-wrap: balance; margin: 0;
}
.cover h1 em { color: #ffe2af; }
.composer-wrap { width: min(54vw, 44.375rem, 100%); margin: clamp(1.5rem, 3.9svh, 2.5rem) auto 0; }
.composer {
  text-align: left; padding: 18px 15px 14px 20px; color: var(--ink); background: white;
  border-radius: 26px; box-shadow: 0 0 0 5px #ffffff26, 0 18px 44px -15px #210c064d;
}
.composer:focus-within { box-shadow: 0 0 0 5px #ffffff55, 0 20px 50px -12px #210c0659; }
@media (max-width: 53.125rem), (max-aspect-ratio: 1/1) {
  .cover h1 { font-size: min(14.2vw, 6.1rem); line-height: .94; }
  .composer-wrap { width: min(100% - 2.5rem, 40rem); }
  .composer { padding: 14px 12px 11px 14px; border-radius: 22px; }
}
```

### Construire le fond tramé

La version froide loge un personnage vertical de proportion 2/3 à droite, en partie hors cadre. Une composition dessinée sur canevas occupe l’autre côté. La version chaude associe une arche carrée qui déborde à droite, une planète à gauche et un horizon en contrebas. Le dessin peut changer radicalement de silhouette tout en gardant la densité, les valeurs et le rapport d’échelle.

- Choisir une image que l’on est autorisé à utiliser. Isoler les grandes masses claires et sombres. Faire un essai avec deux encres à la taille d’affichage.
- Un dégradé radial répété se superpose à l’image. Un filtre de contraste élevé transforme les écarts de luminosité en points de tailles différentes. Le mode `screen` fond les noirs dans l’aplat. Sur une source de polarité opposée, inverser les valeurs. Juger les détails après réduction.
- Partir d’un pas de 5 px sur grand écran et de 3 px sur téléphone. Atténuer le motif derrière le titre par un masque ou un dégradé de la couleur du fond. Réserver les étoiles ou courbes très fines aux espaces vides.
- Placer les calques en position absolue dans un contexte isolé. Les rendre décoratifs avec `aria-hidden="true"` et `pointer-events: none`. Un petit cercle de clic peut s’évanouir en 340 ms sur une partie libre. Couper cet effet si la réduction des mouvements est active.

Repères dans [style.css](../assets/escale/style.css) avec `.paysage` et `.houle`.

## 3. Du premier mot au rendez-vous

| Élément | Version froide | Version chaude |
|---|---|---|
| Titre en deux temps | Décrivez la tâche. On s’en charge. | Décrivez votre idée. On la construit. |
| Trois raccourcis | Envoyer une facture, suivre une commande, recevoir le total des ventes | Présenter son activité, vendre en ligne, prendre des réservations |
| Exemple de phrase modifiable | « Envoyez une facture après chaque vente. » | « Je veux vendre mes parfums en ligne. » |

1. Le visiteur écrit librement ou complète un exemple. Entrée ajoute une ligne. Les choix de technologie, d’IA et d’applications restent hors du premier écran.
2. Après une pause ou un clic sur « Estimer », le calcul porte sur la demande entière. Indiquer l’attente dans la commande avec `aria-busy`. Ignorer les anciennes réponses. Garder l’erreur à côté du champ, sans déplacer le titre.
3. Afficher le périmètre et le montant dans la barre. Le bouton devient « Continuer ». Seule cette action ouvre la demande d’e-mail. Si un chiffrage fiable est impossible, indiquer ce qu’il faut préciser ou afficher « Sur devis ». Garder la devise de chaque service. Pour une demande mixte, présenter les montants séparément.
4. Préparer le calendrier sans données de formulaire dès la saisie quand c’est possible. Après l’enregistrement, préremplir l’adresse pour la réservation. Le bouton d’appel direct dans la section du studio ouvre le calendrier sans prétendre avoir enregistré une demande.

Voir [le parcours de demande](conception.md) pour l’analyse du texte et les règles de calcul.

## 4. Montrer une preuve et terminer

- **Version froide.** Un bloc compact réunit le studio, la promesse de voir un premier aperçu avant paiement, le tarif de départ, l’appel et une démonstration fictive. Faire reconnaître la même commande du paiement à la réception de la facture. La vidéo doit rester compréhensible sans le son. Garder les bruitages discrets et charger la vidéo à la demande.
- **Version chaude.** Les produits du studio sont identifiés comme tels. Montrer des captures récentes et lisibles, puis le bloc du studio et l’appel gratuit. Un travail client nécessite son accord. La mention d’un produit interne ne vaut pas témoignage.
- **Pied de page.** Donner accès à la FAQ et aux mentions utiles. Sur la version chaude, les tarifs et les exemples détaillés sont accessibles à la demande. Garder les informations secondaires hors de la zone de saisie.

### Si la demande porte sur la version longue ou Escale

La version plus longue présentait des cartes tarifaires, une FAQ sur deux colonnes puis un grand mot tramé. Conserver cette variante uniquement sur demande. Pour la FAQ, utiliser une grille `1fr 1.4fr` avec un titre court à gauche et des `details` à droite. Le mot décoratif en italique peut déborder du cadre éditorial. Remplir les lettres avec `background: radial-gradient(circle, var(--accent) 1.25px, transparent 1.75px) 0 0 / 6px 6px`, `background-clip: text` et `color: transparent`. Masquer ce doublon aux lecteurs d’écran.

## 5. Recomposer en portrait

- Garder la marque et la langue accessibles. Recalculer le titre sur sa largeur réelle, autour de 14 à 16vw et d’un interligne de 0,94. Réduire le rayon du champ à 22 px et la saisie à 16 px.
- Conserver les trois raccourcis sans ouverture préalable. Raccourcir leurs libellés si nécessaire, garder les phrases complètes au clic. Préserver des zones tactiles confortables.
- Si le résumé est long, lui donner toute la largeur au-dessus de la ligne du montant et du bouton. Éviter les ruptures dans les unités et les noms d’applications.
- Recomposer les preuves en colonne quand les détails deviennent illisibles. Réserver l’espace des images et de la vidéo avant leur chargement. Vérifier le décor, la saisie multiligne, l’erreur et le calendrier dans les deux langues, sur téléphone étroit et sur bureau.

---

# FICHIER : references/modele-de-site.md

---
tags: [modele, design-web]
aliases: [Brief de site à dupliquer]
---
# Modèle de site à dupliquer

**Mode d’emploi** · Dupliquer cette note dans le projet. Remplir ce qui est connu, laisser « À DÉFINIR » en privé pour le reste. Supprimer les rubriques sans objet. Le [modèle Escale](../assets/escale/index.html) illustre une possibilité. Voir le [guide d’adaptation](adapter-escale.md) et le [skill](../SKILL.md).

## Demande prête à copier

> Utilise $design-web et cette note. Commence par l’action que mon visiteur veut accomplir. Garde les parties validées. Pour les ressemblances, respecte exactement la portée indiquée plus bas. Rends les actions utiles sur place, y compris après modification ou erreur. Préserve le brouillon et vérifie les chemins voisins. Ne reprends aucun fait, prix ou service d’une marque précédente. Fais les choix réversibles et annonce seulement ceux qui ont une conséquence. Livre localement, sans publication.

## 1. Décision de départ

| Question | Réponse du projet |
|---|---|
| Nom, métier, public et lieu ou marché | À DÉFINIR |
| Situation concrète du visiteur à son arrivée | À DÉFINIR |
| Ce qu’il doit comprendre en un coup d’œil | À DÉFINIR |
| Action principale et résultat réel du clic | À DÉFINIR |
| Idée du site en une phrase, et trois endroits où elle se voit | À DÉFINIR |
| Décision que le visiteur doit vraiment prendre, et pourquoi | À DÉFINIR |
| Personne qui parle, langue et tutoiement ou vouvoiement | À DÉFINIR |
| Dossier, dépôt, domaine, environnement et limite de livraison | À DÉFINIR |
| Liens, visuels et preuves autorisés | À DÉFINIR |

## 2. Fidélité à la référence

Cocher une intention par partie si elles diffèrent. Écrire le nom de la partie à côté.

- [ ] Reprendre uniquement l’idée ou l’effet.
- [ ] Reprendre les proportions et le comportement de la partie nommée.
- [ ] Reprendre le modèle Escale complet avec une autre identité.
- [ ] Faire une création libre selon les préférences de la personne.
- [ ] Corriger une zone précise sans toucher aux autres.

**À conserver** · À DÉFINIR  
**À interpréter** · À DÉFINIR  
**À éviter, avec capture ou motif s’il a été donné** · À DÉFINIR  
**Signe distinctif, geste ou objet qui remplace le décor** · À DÉFINIR  
**Palette, typographies, iconographie et droits** · À DÉFINIR

## 3. Ordre de page à adapter

Pour une déclinaison d’Escale, garder une action principale, une preuve pertinente et les accès utiles. Ajouter les autres blocs du tableau uniquement s’ils répondent à une question décisive du visiteur.

| Bloc | Contenu à écrire pour le projet |
|---|---|
| En-tête | Signe, nom, accès indispensables, verbe de l’action principale |
| Premier écran | Phrase de deux groupes de sens, précision utile, action immédiate |
| Outil si pertinent | Exemples visibles, phrases modifiables, aperçu près du champ avant le contact |
| Réalisations | Travail livré, rôle exact et preuve accessible. Sinon exemples nommés comme tels |
| Offres | Objectifs compris par le client et critères qui les distinguent |
| Tarifs | Avantage majeur inclus, prix et unité, limites, option séparée, action contextuelle |
| Déroulement | Ce que le client fournit, ce qui se passe après, ce qu’il doit valider |
| Questions | Objections réelles, réponse brève, détail accessible |
| Dernier écran | Dernière action, accès utiles, marque, grand motif ou mot si demandé |

## 4. Rédiger le parcours avant de coder

| Point | Texte ou règle | Ce qui prouve que c’est vrai |
|---|---|---|
| Titre + phrase d’appui | À DÉFINIR | Offre vérifiée |
| Bouton principal | À DÉFINIR | Résultat réel après clic |
| Libellé court et phrase complète au clic | À DÉFINIR | Exemple modifiable sans envoi |
| Exemple avec deux contraintes | À DÉFINIR | Les deux sont reprises |
| Saisie inexploitable | À DÉFINIR | Aide ciblée sans fausse précision |
| Option modifiée | À DÉFINIR | Aperçu et demande mis à jour |
| Contact et confidentialité | À DÉFINIR | Usage des données et destinataire |
| Indisponibilité | À DÉFINIR | Conservation des choix et reprise |
| Confirmation | À DÉFINIR | Événement qui permet de l’annoncer |

## 5. Conserver les choix et les preuves

| Offre ou ajout | Prix, devise, fréquence | Portée réelle et limites | Source et statut |
|---|---|---|---|
| À DÉFINIR | À DÉFINIR | À DÉFINIR | À DÉFINIR |

**Données attendues et destination** · À DÉFINIR  
**Ce qui reste local, ce qui est simulé, ce qui part vers un prestataire** · À DÉFINIR  
**Ce qui doit passer par un humain** · À DÉFINIR  
**Ce que la marque n’a jamais promis** · À DÉFINIR

Ne mettre aucune clé, donnée client ni valeur de secret dans cette fiche. Distinguer un prix confirmé d’une illustration de mise en page.

## 6. Révision

- [ ] Le texte, la marque et les exemples appartiennent bien au projet.
- [ ] Le premier écran a passé la grille de la [direction artistique](direction-artistique.md), sur une capture réelle.
- [ ] Le clic produit l’effet annoncé sans détour.
- [ ] Le visiteur ne décide que de l’essentiel. Le résultat suit ses corrections et précède la demande de coordonnées.
- [ ] Les montants restent cohérents. Les différences entre démonstration et version publique sont explicites.
- [ ] Aucune modification globale n’a abîmé une partie validée.
- [ ] Téléphone, tablette, bureau, clavier, rechargement et erreurs vérifiés selon la [grille](verification.md).
- [ ] État de livraison et limites consignés.

### Si une nouvelle remarque arrive

| Mots ou zone désignée | Motif réellement donné | Correction et portée | Ce qui reste validé | Test à rejouer |
|---|---|---|---|---|
| À DÉFINIR | Non précisé | À DÉFINIR | À DÉFINIR | À DÉFINIR |

Ne faire évoluer la règle générale que si la portée de la demande le justifie. Conserver les choix particuliers dans cette fiche.

---

# FICHIER : references/adapter-escale.md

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

---

# FICHIER : assets/escale/index.html

```html
<!doctype html>
<html lang="fr" data-encre="pin">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="robots" content="noindex,nofollow">
  <title>Atelier Escale · Affiches de voyage à composer</title>
  <meta name="description" content="Composez une affiche de voyage en choisissant votre lieu, un paysage et une encre. Modèle interactif local.">
  <script>
    // Choix local, relu avant le dessin de la page. Adapter la clé au nouveau projet.
    try {
      const encre = localStorage.getItem('escale.encre.v1');
      if (['pin','argile','bleu'].includes(encre)) document.documentElement.dataset.encre = encre;
    } catch {}
  </script>
  <link rel="icon" href="soleil.svg">
  <script>
    if (location.protocol !== 'file:') {
      for (const nom of ['instrument','italique','geist']) {
        const lien=document.createElement('link');
        lien.rel='preload'; lien.as='font'; lien.type='font/woff2'; lien.crossOrigin='anonymous';
        lien.href='polices/'+nom+'.woff2'; document.head.append(lien);
      }
    }
  </script>
  <link rel="stylesheet" href="style.css">
  <script defer src="atelier.js"></script>
</head>
<body>
<a class="skip" href="#lieu">Composer mon affiche</a>
<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="defs">
  <symbol id="fleche" viewBox="0 0 24 24"><path d="M12 21V3M4 11l8-8 8 8"/></symbol>
  <symbol id="mer" viewBox="0 0 24 24"><path d="M2 15q2-3 5 0t5 0 5 0 5 0M2 20q2-3 5 0t5 0 5 0 5 0M3 10h18M7 10a5 5 0 1 1 10 0"/></symbol>
  <symbol id="alpes" viewBox="0 0 24 24"><path d="M2 20 12 3l10 17zM7.5 11l3 1.5L13 10l3.5 1.5"/></symbol>
  <symbol id="ville" viewBox="0 0 24 24"><path d="M3 21V10l6-5 5 4v12M7 21v-5a2 2 0 0 1 4 0v5M14 12l7-3v12M1 21h22M9 9v1"/></symbol>
  <symbol id="cap" viewBox="0 0 48 40">
    <path d="M2 26h44M7 31h34m-27 5h20" stroke-width="2.6"/>
    <path fill="currentColor" stroke="none" d="M10 23a14 14 0 0 1 28 0Z"/>
    <path d="M24 1v5M13 4l2.5 4m-11 4 4 2M35 4l-2.5 4m11 4-4 2M1 20h5m36 0h5" stroke-width="2.4"/>
  </symbol>
</svg>
<main>
  <!-- A. Un seul geste principal, les autres entrées retrouvent sa sélection. -->
  <section id="debut" class="hero aplat" aria-labelledby="titre">
    <div class="paysage" aria-hidden="true">
      <div class="voilier"></div><div class="phare"></div><div class="houle"></div>
    </div>
    <header class="haut large">
      <a class="marque" href="#debut"><svg aria-hidden="true"><use href="#cap"/></svg><span>Atelier <em>Escale</em></span></a>
      <button id="menu" aria-controls="navigation" aria-expanded="false">Menu</button>
      <nav aria-label="Navigation principale" id="navigation">
        <a href="#affiches">Affiches</a><a href="#formats">Formats et tarifs</a><a href="#questions">Questions</a>
      </nav>
      <button class="pilule" data-composer>Composer <svg class="diag" aria-hidden="true"><use href="#fleche"/></svg></button>

    </header>
    <div class="centre">
      <h1 id="titre">Votre voyage<br><em>en affiche.</em></h1>
      <p class="intro">Écrivez le nom d’un lieu et choisissez le paysage de votre affiche.</p>
      <noscript>Activez JavaScript pour composer une affiche sur cet appareil.</noscript>
      <div id="outil">
        <form id="composition" class="papier">
          <label class="sr" for="lieu">Nom du lieu à inscrire sur l’affiche</label>
          <input type="text" id="lieu" required maxlength="32" placeholder="Un lieu… Tanger, Capri, Oran" autocomplete="off" aria-describedby="erreur-lieu">
          <div class="outils">
            <fieldset><legend class="sr">Encre de l’affiche et du site</legend>
              <label><input type="radio" name="encre" value="pin" checked><span class="sr">Pin</span></label>
              <label><input type="radio" name="encre" value="argile"><span class="sr">Argile</span></label>
              <label><input type="radio" name="encre" value="bleu"><span class="sr">Outremer</span></label>
            </fieldset>
            <span class="teinte" id="nom-encre">Encre</span>
            <button type="submit" class="rond" aria-label="Voir mon affiche"><svg aria-hidden="true"><use href="#fleche"/></svg></button>
          </div>
          <p id="erreur-lieu" class="erreur" role="alert"></p>
        </form>
        <div class="choix" role="group" aria-label="Choisir un paysage">
          <button data-scene="mer" aria-pressed="false"><svg aria-hidden="true"><use href="#mer"/></svg>Bord de mer</button>
          <button data-scene="alpes" aria-pressed="false"><svg aria-hidden="true"><use href="#alpes"/></svg>Montagne</button>
          <button data-scene="ville" aria-pressed="false"><svg aria-hidden="true"><use href="#ville"/></svg>Vieille ville</button>
        </div>
        <section id="apercu" hidden aria-labelledby="titre-apercu">
          <div id="tirage"></div>
          <div class="legende">
            <p class="rubrique">Votre composition</p>
            <h2 id="titre-apercu" tabindex="-1"></h2>
            <p id="resume"></p>
            <div class="actions"><a id="sauver" class="pilule" download="affiche.svg">Télécharger le SVG <svg class="bas" aria-hidden="true"><use href="#fleche"/></svg></a><button data-composer>Modifier</button></div>
            <button class="lien" data-demande="papier">Préparer un tirage papier</button>
          </div>
        </section>
        <div id="contact-haut"></div>
        <p id="etat" role="status" class="sr"></p>
      </div>
    </div>
    <a class="suite" href="#affiches">Voir les affiches <svg aria-hidden="true" class="bas"><use href="#fleche"/></svg></a>
  </section>

  <!-- B. Le modèle illustre des propositions, sans inventer de références clients. -->
  <section class="bloc large" id="affiches" aria-labelledby="galerie-titre">
    <div class="depart">
      <h2 id="galerie-titre">Trois <em>paysages.</em></h2>
      <p>Les dessins sont des exemples. Choisissez celui qui vous plaît pour y inscrire votre propre destination.</p>
    </div>
    <div class="galerie" id="exemples"></div>
    
  </section>

  <!-- C. Tarifs et options de démonstration. Modifier le catalogue dans atelier.js. -->
  <section id="formats" aria-labelledby="formats-titre">
    <div class="large bloc">
      <div class="depart">
        <div><p class="rubrique">Tarifs de démonstration</p><h2 id="formats-titre">Les <em>formats.</em></h2></div>
        <p class="inclus">Le fichier numérique <em>inclus</em><span>Vous le gardez aussi avec chaque tirage.</span></p>
      </div>
      <div id="gamme"></div>
      <div class="option papier">
        <div><h3>Un autre format <button id="info" type="button" aria-label="Détails des formats sur mesure" aria-controls="precision" aria-describedby="precision" aria-expanded="false">i</button></h3>
          <p id="precision" hidden>Indiquez les dimensions en centimètres et le nombre de tirages dans votre demande.</p></div>
        <p>Pour un mur entier ou une série de petits cadres, nous adaptons les dimensions sur devis.</p>
        <button class="cadre" data-demande="special">Préciser les dimensions <svg class="diag" aria-hidden="true"><use href="#fleche"/></svg></button>
      </div>
      <div id="contact-prix"></div>
    </div>
  </section>
  <!-- D. Fin du parcours -->
  <section id="questions" class="large bloc grille" aria-labelledby="faq-titre">
    <div><p class="rubrique">Questions fréquentes</p><h2 id="faq-titre">Bon <em>à savoir.</em></h2></div>
    <div>
      <details><summary>Puis-je changer le nom du lieu ?</summary><p>Oui. Choisissez un dessin et remplacez le texte dans la barre. La composition affiche le nom que vous lui donnez. Le paysage reste celui du modèle choisi.</p></details>
      <details><summary>Comment garder mon affiche ?</summary><p>Sous votre aperçu, choisissez « Télécharger le SVG ». Vous pouvez ouvrir ce fichier dans un navigateur ou dans un éditeur vectoriel.</p></details>
      <details><summary>Comment comparer deux couleurs ?</summary><p>Changez l’encre dans la barre, puis téléchargez chaque version. Seule la dernière couleur choisie est mémorisée dans ce navigateur si le stockage est disponible.</p></details>
      <details><summary>Est-ce que je peux commander un tirage ici ?</summary><p>Cette démonstration vous permet de préparer un fichier de demande. Aucune commande, aucun paiement et aucun envoi à un atelier ne sont effectués.</p></details>
    </div>
  </section>
</main>
<footer class="aplat">
  <div class="large">
    <div class="liens">
      <a class="marque" href="#debut"><svg aria-hidden="true"><use href="#cap"/></svg><span>Atelier <em>Escale</em></span></a>
      <nav aria-label="Pied de page"><a href="#affiches">Affiches</a><a href="#formats">Formats et tarifs</a><a href="#questions">Questions</a></nav>
      <button class="pilule" data-demande="papier">Préparer un tirage <svg class="diag" aria-hidden="true"><use href="#fleche"/></svg></button>
    </div>
    <div id="contact-bas"></div>
    <div class="signature" aria-hidden="true">Escale</div>
    <div class="mentions"><span>Atelier fictif · Modèle local</span><a href="#debut">Haut de page ↑</a></div>
  </div>
</footer>
<!-- Un formulaire unique. Aucun envoi dans ce modèle. -->
<form id="demande" class="papier" hidden>
  <div class="entete"><h3 id="offre">Préparer ma demande</h3><button type="button" id="fermer" aria-label="Fermer la demande">×</button></div>
  <p id="prix"></p>
  <div class="saisie">
    <label>Lieu à illustrer<input id="destination" required maxlength="32" autocomplete="off" aria-describedby="erreur-destination"><span class="erreur" id="erreur-destination" role="alert"></span></label>
    <label>Paysage<select id="illustration"><option value="mer">Bord de mer</option><option value="alpes">Montagne</option><option value="ville">Vieille ville</option></select></label>
  </div>
  <label>Précisions <span id="aide-detail">(facultatif)</span><textarea id="detail" rows="2" maxlength="500" aria-describedby="erreur-detail"></textarea><span id="erreur-detail" class="erreur" role="alert"></span></label>
  <div class="saisie fin">
    <label>E-mail de réponse (facultatif)<input id="mail" type="email" autocomplete="email" placeholder="vous@exemple.fr" maxlength="200" aria-describedby="erreur-mail"><span class="erreur" id="erreur-mail" role="alert"></span></label>
    <button type="submit" class="valider">Télécharger ma demande ↓</button>
  </div>
  <p class="usage">Votre e-mail reste dans le fichier téléchargé. Rien n’est envoyé à l’atelier.</p>
  <p role="status" id="retour"></p>
</form>
</body>
</html>
```

---

# FICHIER : assets/escale/style.css

```css
/* 01  Variables de marque et polices. Les couleurs des affiches sont dans atelier.js. */
@font-face{font-family:Geist;src:url(polices/geist.woff2) format('woff2');font-weight:100 900;font-display:swap}
@font-face{font-family:Instrument;src:url(polices/instrument.woff2) format('woff2');font-display:swap}
@font-face{font-family:Instrument;src:url(polices/italique.woff2) format('woff2');font-style:italic;font-display:swap}
@font-face{font-family:Relais;src:local('Times New Roman');size-adjust:82%}
:root{
  --pin:#064e49;--argile:#a43720;--bleu:#283f96;
  --accent:var(--pin);--beurre:#ffdb9c;--papier:#faf6eb;--sable:#eee8d8;
  --texte:#1b251f;--doux:#505c54;--ligne:#25342138;--serif:Instrument,Relais,serif;
  --bord:clamp(20px,5.4vw,90px);--mouvement:.22s cubic-bezier(.2,.75,.25,1);
  font-family:Geist,system-ui,sans-serif;scroll-behavior:smooth
}
:root[data-encre=argile]{--accent:var(--argile);--beurre:#ffe1ac;--papier:#fff6e9;--sable:#f2e4d4}
:root[data-encre=bleu]{--accent:var(--bleu);--beurre:#ffe0af;--papier:#f8f6ef;--sable:#e9e7e0}
*{box-sizing:border-box}
body,h1,h2,h3,p,fieldset{margin:0}
body{background:var(--papier);color:var(--texte);line-height:1.52}
button,input,textarea,select{font:inherit;color:inherit;border:0;background:none;padding:0}
button,summary,select{cursor:pointer}
button,a{touch-action:manipulation}
button,a,summary,input,select,textarea{transition:color var(--mouvement),background-color var(--mouvement),box-shadow var(--mouvement)}
a{color:inherit;text-decoration:none}
h1,h2{font:400 clamp(3.85rem,6.45vw,6.6rem)/.96 var(--serif);letter-spacing:-.027em;text-wrap:balance}
h2 em{color:var(--accent)}
h3{font-size:1.42rem;font-weight:550;letter-spacing:-.035em;line-height:1.2}
[hidden]{display:none!important}
.sr,.defs,.skip:not(:focus){position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.skip:focus{position:absolute;z-index:4;inset:10px auto auto 10px;background:white;padding:12px}
.aplat{background:var(--accent);color:var(--papier)}
.papier{color:var(--texte);background:var(--papier)}
:focus-visible{outline:2px solid currentColor;outline-offset:4px}
:root,.papier{--fond-selection:var(--accent);--texte-selection:white}
.aplat{--fond-selection:white;--texte-selection:var(--accent)}
*::selection{background:var(--fond-selection);color:var(--texte-selection);text-shadow:none}
input,textarea{caret-color:var(--accent)}
@media (pointer:fine) and (forced-colors:none){
  body{cursor:url(pointer.svg) 3 3,auto}
  a,button,summary,select,fieldset label,input[type=radio]{cursor:url(hand.svg) 10 2,pointer}
  input:not([type=radio]),textarea{cursor:url(text-cursor.svg) 9 13,text}
}
.large{width:min(1300px,100% - 2 * var(--bord));margin-inline:auto}
svg:not(.dessin){width:1.2em;height:1.2em;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round;flex:none}
svg.bas{transform:rotate(180deg)}
svg.diag{transform:rotate(45deg)}
.rubrique{font:500 .81rem/1.4 ui-monospace,Consolas,monospace;text-transform:uppercase;letter-spacing:.075em;color:var(--accent);margin-bottom:18px}
.pilule,.cadre,.valider{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:46px;padding:11px 21px;line-height:1.3;font-size:.96rem;font-weight:520;border-radius:999px;background:var(--papier);color:var(--texte)}
.pilule:focus-visible,.carte.aplat .cadre:focus-visible{outline-color:var(--beurre)}
.pilule:hover,.carte.aplat .cadre:hover{background:var(--beurre)}
.haut,.liens,.mentions,.entete,.outils,.actions,nav,.marque,.choix,.choix button,.suite{display:flex;align-items:center;gap:16px}
.haut,.liens,.mentions,.entete{justify-content:space-between}
.marque{font-size:1.5rem;font-weight:610;letter-spacing:-.055em;gap:10px;line-height:1;white-space:nowrap}
.marque em{font:italic 1.25em/1 var(--serif);letter-spacing:-.025em}
.marque svg:not(.dessin){width:1.6em;height:1.55em;color:var(--beurre)}
nav{gap:clamp(18px,2.6vw,44px);font-weight:480;font-size:.98rem}
nav a{padding-block:10px}
nav a:hover,.suite:hover,.lien:hover,.mentions a:hover{color:var(--beurre)}
/* 02  Premier écran, illustration en points et outil. */
.hero{position:relative;isolation:isolate;display:flex;flex-direction:column;min-height:clamp(690px,100svh,1080px)}
.paysage{position:absolute;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
.voilier,.phare,.houle{position:absolute}
.voilier,.phare{background:var(--art) center/contain no-repeat;mask:radial-gradient(circle,#000 1.38px,transparent 1.6px) 0 0/3.6px 3.6px}
.voilier{--art:url(voilier.svg);left:0;bottom:-2px;width:min(30vw,525px);aspect-ratio:440/620}
.phare{--art:url(phare.svg);right:-2px;bottom:-3px;width:min(28vw,480px);aspect-ratio:425/740}
.houle{background:radial-gradient(circle,var(--beurre) 1.35px,transparent 1.6px) 0 0/3.6px 3.6px;inset:auto 0 0;height:4.7%;mask-image:linear-gradient(transparent,#0008)}
.haut{padding-block:23px;position:relative;z-index:2}
.haut nav{position:absolute;left:50%;transform:translateX(-50%)}
#menu{display:none}
.centre{width:100%;margin:auto;padding:clamp(36px,5.7vh,78px) var(--bord) clamp(36px,6vh,90px);text-align:center}
h1{font-size:clamp(5.6rem,min(9.8vw,15.5vh),9.6rem);line-height:.88}
h1 em,.aplat h2 em,.aplat .rubrique{color:var(--beurre)}
.intro{margin:clamp(25px,4.3vh,45px) auto clamp(24px,3.6vh,38px);max-width:51vw;font-size:clamp(1rem,1.25vw,1.2rem);text-wrap:balance}
#outil{width:min(100%,53vw,710px);margin:auto}
#composition{background:#fffefa;text-align:left;padding:19px 17px 13px 22px;border-radius:28px;box-shadow:0 0 0 5px #ffffff38,0 18px 40px #001b1926;transition:box-shadow var(--mouvement)}
#composition:focus-within{box-shadow:0 0 0 5px #ffffff73,0 15px 44px #04161438}
#lieu{font-size:1.15rem;width:100%;min-height:33px;outline-offset:3px}
#lieu:focus{outline:0}
#lieu::placeholder{color:#626c69;opacity:1}
.outils{margin-top:26px;gap:9px}
fieldset{display:flex;align-items:center;padding:0;border:0;min-width:0}
fieldset label{width:36px;min-height:44px;display:grid;place-items:center}
fieldset input{appearance:none;border-radius:100%;width:19px;height:19px;margin:0;background:var(--pin)}
input[value=argile]{background:var(--argile)}
input[value=bleu]{background:var(--bleu)}
fieldset input:checked{box-shadow:0 0 0 3px white,0 0 0 4px var(--texte)}
fieldset input:focus-visible{outline-offset:6px}
.teinte{font-size:.9rem;color:var(--doux)}
.rond{border-radius:50%;display:grid;place-items:center;background:var(--accent);color:white;margin-left:auto;width:48px;height:48px;font-size:1.3rem}
.rond:hover,.valider:hover{background:var(--texte)}
.rond:focus-visible,.valider:focus-visible{outline-color:var(--accent)}
.choix{margin-top:23px;justify-content:center;gap:10px;flex-wrap:wrap}
.choix button{border-radius:24px;font-size:.93rem;padding:10px 16px;gap:8px;min-height:44px;border:1px solid #ffffff78;font-weight:470;line-height:1.28}
.choix button:hover,.choix [aria-pressed=true]{background:var(--papier);color:var(--accent)}
.choix button:focus-visible{outline-color:var(--beurre)}
@media (hover:none){.choix button[aria-pressed=false]:hover{background:transparent;color:inherit}}
.suite{align-self:center;gap:8px;font-size:.95rem;padding:12px;margin:0 auto clamp(23px,4.7vh,70px)}

#apercu,#demande,#composition{scroll-margin:24px}


#apercu{margin-top:25px;padding-top:25px;border-top:1px solid #ffffff50;text-align:left;display:grid;grid-template-columns:36% 1fr;gap:clamp(20px,2.5vw,40px);align-items:center}
.dessin{width:100%;height:auto;display:block;box-shadow:0 12px 22px #091c151c}
.legende{min-width:0}
.legende .rubrique{margin-bottom:10px}
.legende h2{font-size:clamp(2.6rem,4.1vw,4.7rem);overflow-wrap:anywhere;margin-bottom:11px}
.legende h2:focus{outline:none}
.actions{flex-wrap:wrap;margin-block:22px 16px;gap:12px}
.lien,.actions button{text-decoration:underline;text-underline-offset:.24em;min-height:42px}
/* 03  Exemples avant l’offre. */
.bloc{padding-block:clamp(82px,8.75vw,145px)}
.depart{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;margin-bottom:clamp(32px,4vw,60px)}
.depart>p{max-width:39ch;color:var(--doux);font-size:1.08rem}
.galerie,#gamme{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(16px,2vw,36px)}
.exemple{text-align:left}
.exemple .feuille{display:block;padding:10% 16%;background:var(--sable)}
.exemple:nth-child(2) .feuille{background:#e2e6d7}
.exemple:nth-child(3) .feuille{background:#edddcd}
.feuille .dessin{transition:transform .35s ease-in-out;box-shadow:1px 3px 4px #171e1226,3px 14px 22px #35281422}
.exemple:hover .dessin{transform:translateY(-5px)}
.nom{display:flex;align-items:center;justify-content:space-between;font-size:1.32rem;font-weight:530;letter-spacing:-.03em;margin-top:16px}
.exemple small{font-size:.95rem;color:var(--doux)}
#formats{background:var(--sable)}
.depart .inclus{font-size:clamp(1.45rem,2.12vw,2rem);color:var(--texte);letter-spacing:-.04em;line-height:1.15}
.inclus em{font:italic 1.2em var(--serif);color:var(--accent)}
.inclus span{display:block;font-size:1rem;color:var(--doux);margin-top:8px;letter-spacing:0;line-height:1.5}
.carte,.option{border:1px solid var(--ligne);padding:clamp(22px,2.6vw,42px)}
.carte{display:flex;flex-direction:column;gap:18px}
.montant{font:400 4.6rem/1 var(--serif);letter-spacing:-.035em}
.carte p{border-top:1px solid var(--ligne);padding-top:19px;min-height:6.5em}
.carte.aplat p{border-color:#ffffff7a}
.cadre{border:1px solid var(--ligne);border-radius:2px;background:transparent;margin-top:auto}
.cadre:hover,.carte.aplat .cadre{background:var(--accent);color:var(--papier)}
.carte.aplat .cadre{background:var(--papier);color:var(--texte);border-color:transparent}
.option{display:grid;grid-template-columns:1fr 1.5fr auto;align-items:center;gap:30px;margin-top:22px}
.option .cadre{margin-top:0}
.option>div{position:relative}
#info{display:inline-grid;place-content:center;width:32px;height:32px;vertical-align:middle;font:italic 1.2rem/1 Georgia;color:var(--accent);position:relative}
#info:after{content:"";position:absolute;inset:5px;border:1px solid currentColor;border-radius:50%}
#precision{background:var(--texte);color:white;padding:15px 18px;position:absolute;inset:auto auto 100% 0;width:min(300px,100%);font-size:.95rem;z-index:2;border-radius:10px}
/* 04  Une seule demande réutilisable et des erreurs au bon endroit. */
#demande{padding:clamp(19px,3vw,38px);margin:25px auto 0;max-width:800px;border-radius:20px;text-align:left;box-shadow:inset 0 0 0 1px var(--ligne)}
.entete h3{font-size:clamp(1.45rem,2.4vw,2rem)}
#fermer{font-size:1.65rem;min-width:40px;min-height:44px}
#demande label{display:block;font-size:.96rem}
#demande :is(input,textarea,select){display:block;border:1px solid #949e95;background:white;border-radius:8px;padding:10px 12px;width:100%;min-height:48px;margin-top:6px;font-size:1rem;resize:vertical}
.saisie{display:grid;gap:16px;grid-template-columns:1fr 1fr;margin-block:18px}
.saisie.fin{align-items:start;grid-template-columns:1fr auto;margin-bottom:8px}
.valider{background:var(--accent);color:white;min-height:48px;margin-top:29px;border-radius:8px}
.usage,#prix{color:var(--doux);font-size:.93rem}
.erreur:not(:empty){color:#952405;font-size:.94rem;margin-top:7px;display:block}
[aria-invalid=true]{box-shadow:inset 0 -2px #952405}
#retour:not(:empty){margin-top:12px;font-weight:550}
/* 05  FAQ et signature */
.grille{display:grid;grid-template-columns:1fr 1.4fr;gap:clamp(35px,4vw,62px);max-width:1190px}
.grille h2 em{display:block}
details{border-top:1px solid var(--ligne)}
details:last-of-type{border-bottom:1px solid var(--ligne)}
summary{display:flex;align-items:center;justify-content:space-between;gap:20px;list-style:none;padding-block:22px;font-size:1.13rem;font-weight:490;letter-spacing:-.02em}
summary::-webkit-details-marker{display:none}
summary:after{content:'+';color:var(--accent);font-size:1.65rem;line-height:1;transition:transform var(--mouvement)}
details[open] summary:after{transform:rotate(45deg)}
details p{margin:0 20px 23px 0;color:var(--doux);max-width:56ch}
footer{padding-top:clamp(45px,6vw,100px)}
.signature{pointer-events:none;text-align:center;font:italic min(43vw,620px)/.98 var(--serif);margin-block:24px 30px;letter-spacing:-.055em;padding-right:.06em;color:var(--beurre);user-select:none}
@supports (background-clip:text){.signature{background:radial-gradient(circle,var(--beurre) 44%,transparent 52%) 0 0/clamp(3px,.4vw,6px) clamp(3px,.4vw,6px);background-clip:text;color:transparent}}
.mentions{font-size:.88rem;border-top:1px solid #ffffff66;padding-block:24px 32px}
.mentions a{white-space:nowrap}
/* 06  Recomposition selon la place utile */
@media(max-width:1100px){
  #outil{width:min(66vw,690px)}
  .phare{width:24vw;right:-3%}.voilier{width:24vw;left:-2.5%}
  .intro{max-width:65vw}
  .option{grid-template-columns:1fr 1.4fr}.option .cadre{grid-column:2;justify-self:start}
  .haut nav{position:static;transform:none}
  .liens{flex-wrap:wrap}.liens nav{order:3;width:100%}
}
@media(max-width:850px){
  .haut{padding-block:15px;gap:12px}
  .haut .pilule{display:none}
  #menu{display:block;min-height:44px;padding-inline:9px}
  .haut nav{display:none;position:absolute;top:100%;left:0;right:0;background:var(--papier);color:var(--texte);padding:13px 20px;border-radius:16px;box-shadow:0 12px 28px #0002}
  .haut nav.visible{display:grid;gap:5px}
  .haut nav a:hover{color:var(--accent)}
  .hero{min-height:max(740px,100svh)}
  #outil{width:100%;max-width:580px}
  .intro{max-width:440px}
  .centre{padding:34px var(--bord) 164px}
  .phare{width:200px;right:-24px;bottom:-34px}.voilier{width:225px;left:-14px;bottom:-10px}
  .paysage{top:auto;height:min(44vw,245px);mask-image:linear-gradient(transparent,#000 29%)}
  .hero.ouvert .paysage{height:125px}.hero.ouvert .centre{padding-bottom:55px}
  .suite{margin-bottom:34px}
  .depart,.liens{align-items:flex-start;flex-direction:column}
  .depart{gap:18px}.galerie{gap:14px}
  .depart>p{max-width:48ch}
  .grille{grid-template-columns:1fr}
  .grille h2 em{display:inline}
  #gamme{grid-template-columns:1fr}
  .carte{display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px}
  .montant{font-size:3.4rem}
  .carte p,.carte .cadre{grid-column:1/-1;min-height:0}
  .option{display:block}.option p{margin-block:12px}.option .cadre{width:100%}
  .option #precision{margin:0}
  .liens nav{order:0}
}
@media(max-width:650px){
  h1{font-size:clamp(3.8rem,17.8vw,6rem);line-height:.94}
  .hero{min-height:max(690px,100svh)}
  .intro{font-size:1rem;margin-block:22px 27px}
  .centre{padding:30px var(--bord) clamp(88px,calc(54vw - 62px),166px)}
  .voilier{width:40vw;left:-8vw;bottom:-6px}.phare{width:37vw;right:-6vw;bottom:-11px}
  .paysage{height:min(54vw,245px);mask-image:linear-gradient(transparent,#000 21%)}
  .hero.ouvert .centre{padding-bottom:46px}

  .hero.ouvert .paysage{height:88px}
  .suite{font-size:.9rem;gap:4px}
  #composition{padding:15px 12px 10px 15px;border-radius:21px}
  #lieu{font-size:1rem}
  .outils{gap:3px;margin-top:17px}
  .teinte{font-size:.83rem}
  fieldset label{width:34px}
  .rond{width:44px;height:44px}
  .choix{gap:7px;margin-top:19px}
  .choix button{font-size:.87rem;padding:9px 12px;gap:6px}
  #apercu{grid-template-columns:1fr;text-align:center}
  .legende .rubrique{margin-bottom:8px}
  #tirage{width:min(68%,225px);margin:auto}
  .actions{justify-content:center;margin-block:15px 2px}
  .galerie{grid-template-columns:1fr;gap:34px}
  .exemple .feuille{padding:10% 18%}
  .bloc{padding-block:65px}
  .saisie,.saisie.fin{grid-template-columns:1fr;gap:12px}
  .valider{margin-top:0}
  .liens nav{font-size:.92rem;gap:16px;flex-wrap:wrap}
  summary{font-size:1.04rem}
  .mentions{font-size:.8rem}
}
@media(max-width:440px){.choix button svg{display:none}.choix button{padding-inline:10px}.teinte{font-size:.8rem}}
@media(max-width:365px){.teinte{display:none}.choix button{padding-inline:8px;font-size:.84rem}.choix{gap:5px}.suite{font-size:.82rem}.marque{font-size:1.3rem}.montant{font-size:2.8rem}}
@media(prefers-reduced-motion:reduce){:root{scroll-behavior:auto}*,*::after{transition:none!important}.exemple:hover .dessin{transform:none}}
@media(forced-colors:active){fieldset input{appearance:auto}.signature{color:CanvasText}.paysage{display:none}}
```

---

# FICHIER : assets/escale/atelier.js

```js
'use strict';
// 1. Catalogue fictif. L’offre sélectionnée sert à la fois à la carte et au fichier.
const encres = {
  pin:    { nom:'Pin',      nuit:'#093c3d', milieu:'#38796a', jour:'#adc4a1', soleil:'#ef7540' },
  argile: { nom:'Argile',   nuit:'#702f26', milieu:'#ba5134', jour:'#f1ad70', soleil:'#eb5b23' },
  bleu:   { nom:'Outremer', nuit:'#182e6b', milieu:'#3768aa', jour:'#9bbed7', soleil:'#ef854f' }
};
const scenes = {
  mer:   { nom:'Bord de mer', exemple:'Tanger', encre:'pin' },
  alpes: { nom:'Montagne', exemple:'Annecy', encre:'bleu' },
  ville: { nom:'Vieille ville', exemple:'Marrakech', encre:'argile' }
};
const offres = {
  svg: { nom:'Fichier SVG', prix:'Gratuit', texte:'Composez votre affiche ici et gardez le fichier vectoriel sur votre appareil.', action:'Composer en haut' },
  papier: { nom:'Tirage A3', prix:'35 €', texte:'Une affiche de 29,7 × 42 cm sur papier mat, avec la destination de votre choix.', action:'Préparer un A3' },
  grand: { nom:'Tirage A2', prix:'55 €', texte:'Une affiche de 42 × 59,4 cm sur papier mat, pour donner plus de place au paysage.', action:'Préparer un A2' },
  special:{ nom:'Format sur mesure', prix:'Sur devis' }
};
const $ = id => document.getElementById(id);
const lieu = $('lieu'), demande = $('demande'), composition = $('composition');
let encre = document.documentElement.dataset.encre;
let exempleAutomatique = false;
let scene = 'mer', offre = 'papier', origine, lienSVG;
const glyphe = '<svg aria-hidden="true" class="diag"><use href="#fleche"/></svg>';

// 2. Trois illustrations originales. Seules les couleurs contrôlées et les nombres
// entrent dans les tracés. Le nom du lieu est ajouté ensuite par textContent.
function paysage(type, p) {
  const { nuit:n, milieu:m, jour:j, soleil:s } = p, blanc='#fff3d3';
  const astre = (x,y,r) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+s+'"/>';
  const vague = (y,i) => '<path d="M'+(40+i*39%170)+' '+y+'h'+(140-i*11)+'" stroke="'+blanc+'" stroke-width="2"/>';
  const vols = '<path fill="'+n+'" d="M76 238q19-11 37 0 6-17 31-17-25 6-30 25-14-13-38-8zm44-42q13-6 25 2 4-12 21-13-16 5-20 19-9-9-26-8z"/>';
  if(type==='mer') return astre(333,285,83)+vols+
    '<path fill="'+j+'" d="M0 312l60-20 64 15 37 27 65 7 19 18H0z"/>'+
    '<path fill="'+m+'" d="M0 313l55 9 70 38h-125ZM0 364h480v315H0Z"/>'+
    '<path fill="'+n+'" d="M37 467q108-32 210-13t248-37v280H0V480ZM203 424l21 13h69l23-13zM257 261h4v160h-4z"/>'+
    '<path fill="'+blanc+'" d="M251 272q-7 97-53 136l53 10zm15 7q33 91 1 135l51-8z"/>'+
    Array.from({length:9},(_,i)=>vague(472+i*13,i)).join('')+
    '<path fill="'+j+'" d="M0 515l125 28 59 54 101 17 75 66H0Z"/>'+
    '<path fill="'+n+'" d="M0 549l53 12 62 56 79 25 20 38H0z"/>';
  if(type==='alpes') return astre(136,255,78)+
    '<path fill="'+j+'" d="M0 312l85-63 28 17 19-4 120 102 62-35 62 23 104-78v319H0z"/>'+
    '<path fill="'+m+'" d="M0 481l134-135 21-1 118-138 37 39 25-5 80 105 65 18v316H0Z"/>'+
    '<path fill="'+blanc+'" d="M161 338l112-131 37 39 25-5 60 78-56-35 11 40-70-79-6 61-19-35-49 76 4-35z"/>'+
    '<path fill="'+n+'" d="M0 348l91 19 58 35 67 38 61 21 203-90v309H0z"/>'+
    '<path fill="'+j+'" d="M85 451H447l-212 43 142 43-235 135H22l277-135-122-43z"/>'+
    Array.from({length:19},(_,i)=>'<path fill="'+n+'" transform="translate('+(i*26)+' '+(528+Math.round(Math.sin(i)*20))+') scale('+(i%5*.19+.48)+')" d="M0 0l-22 64h9l-27 55h32v70H9v-70h31L14 62h8z"/>').join('');
  const arche=(x,y,taille,c)=>'<path fill="'+c+'" transform="translate('+x+' '+y+') scale('+taille+')" d="M0 83V26Q1 8 20 0q20 8 20 26v57Z"/>';
  return astre(330,245,78)+vols+
    '<path fill="'+j+'" d="M0 305h140v40h110v-21h90v-31h140v387H0Z"/>'+
    '<path fill="'+m+'" d="M0 377h106V262h18v-40h16v40h18v115h30v-60q68-89 136 0v60h103v-26h53v329H0z"/>'+
    arche(124,280,.38,n)+arche(45,411,.73,n)+arche(105,411,.73,n)+
    '<path fill="'+n+'" d="M0 449h163v-67h188v22h108v-38h21v314H0Z"/>'+
    arche(204,404,2.7,j)+arche(224,446,1.8,m)+arche(239,483,1.05,n)+
    '<path fill="'+blanc+'" d="M222 574h72l107 106H111Z"/>'+
    '<path fill="'+n+'" d="M222 574h72l48 48-115-26zm-54 53 136 53h-51l-103-36z"/>';
}
function affiche(nom,type,ton){
  const p=encres[ton], box=document.createElement('div');
  box.innerHTML='<svg class="dessin" viewBox="0 0 480 680" role="img" xmlns="http://www.w3.org/2000/svg">'+
    '<rect width="480" height="680" fill="#fff3d3"/>'+paysage(type,p)+
    '<text text-anchor="middle" x="240" y="117" font-family="Georgia,serif" font-style="italic" fill="'+p.nuit+'"></text>'+
    '<path stroke="'+p.nuit+'" stroke-width="2" d="M180 156h49m22 0h49"/><circle cx="240" cy="156" r="5" fill="'+p.soleil+'"/>'+
    '<rect x="7" y="7" width="466" height="666" stroke="#fff3d3" stroke-width="15" fill="none"/></svg>';
  const svg=box.firstChild, txt=svg.querySelector('text');
  txt.textContent=nom;
  txt.setAttribute('font-size','88');
  const ctx=document.createElement('canvas').getContext('2d');
  ctx.font='italic 88px Georgia,serif';
  if(ctx.measureText(nom).width>400) {
    txt.setAttribute('font-size',String(Math.floor(88*390/ctx.measureText(nom).width)));
    txt.setAttribute('y','103');
  }
  svg.setAttribute('aria-label',nom+' · '+scenes[type].nom+' · '+p.nom);
  return svg;
}

// 3. Validation et confort de lecture. Ne déplacer que ce qui sort du cadre.
function montrer(element) {
  const r=element.getBoundingClientRect();
  if(r.bottom>innerHeight || r.top<0) element.scrollIntoView({block:r.height>innerHeight?'start':'nearest'});
}
function erreur(champ, message='') {
  $('erreur-'+champ.id).textContent=message;
  if(message) {
    champ.setAttribute('aria-invalid','true');
    champ.focus({preventScroll:true});
    montrer(champ.closest('label') || composition);
  } else champ.removeAttribute('aria-invalid');
  return !message;
}
const nomValable = nom => /\p{L}/u.test(nom) && /^[\p{L}\p{M}\p{N} .’‘\x27,–&()·-]+$/u.test(nom);
function valide(champ) {
  const nom=champ.value.trim();
  if(!nom || !/\p{L}/u.test(nom)) return erreur(champ,'Écrivez un nom de lieu, par exemple Oran.');
  if(!nomValable(nom)) return erreur(champ,'Gardez les lettres et la ponctuation du nom du lieu.');
  return erreur(champ);
}
for(const champ of [lieu,$('destination'),$('mail'),$('detail')]){
  champ.addEventListener('input',()=>{erreur(champ);$('retour').textContent='';});
}
function choisir(type){
  scene=type;
  document.querySelectorAll('[data-scene]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.scene===scene)));
  $('illustration').value=type;
}
function dessiner(){
  const nom=lieu.value.trim();
  if(!nomValable(nom)){
    $('apercu').hidden=true;
    $('sauver').removeAttribute('href');
    return;
  }
  $('apercu').hidden=false;
  const svg=affiche(nom,scene,encre);
  $('tirage').replaceChildren(svg);
  $('titre-apercu').textContent=nom;
  $('resume').textContent=scenes[scene].nom+' · Encre '+encres[encre].nom;
  const source=new XMLSerializer().serializeToString(svg);
  if(lienSVG) URL.revokeObjectURL(lienSVG);
  lienSVG=URL.createObjectURL(new Blob([source],{type:'image/svg+xml;charset=utf-8'}));
  $('sauver').href=lienSVG;
}
function composer(type){
  if(!valide(lieu)) return;
  choisir(type);
  $('destination').value=lieu.value.trim();
  $('retour').textContent='';
  erreur($('destination'));
  $('debut').classList.add('ouvert');
  $('apercu').hidden=false;
  dessiner();
  $('etat').textContent='Affiche prête. '+$('titre-apercu').textContent+', '+$('resume').textContent;
  montrer($('apercu'));
}
composition.addEventListener('submit',event=>{event.preventDefault();composer(scene);});
composition.noValidate=true;
function synchroniser(source,autre) {
  exempleAutomatique=false;
  autre.value=source.value;
  erreur(autre);
  if($('debut').classList.contains('ouvert')) dessiner();
}
lieu.addEventListener('input',()=>synchroniser(lieu,$('destination')));
document.querySelectorAll('[data-scene]').forEach(b=>b.addEventListener('click',()=>{
  if(!lieu.value.trim() || exempleAutomatique) {
    lieu.value=scenes[b.dataset.scene].exemple;
    exempleAutomatique=true;
  }
  composer(b.dataset.scene);
}));
function appliquer(ton){
  $('retour').textContent='';
  encre=ton;
  document.documentElement.dataset.encre=ton;
  composition.elements.encre.value=ton;
  $('nom-encre').textContent='Encre '+encres[ton].nom;
  if(!$('apercu').hidden) dessiner();
}
composition.addEventListener('change',e=>{
  if(e.target.name!=='encre') return;
  appliquer(e.target.value);
  try{localStorage.setItem('escale.encre.v1',encre);}catch{}
});
appliquer(encre);
window.addEventListener('pageshow',event=>{
  if(!event.persisted) return;
  try{const ton=localStorage.getItem('escale.encre.v1');if(Object.hasOwn(encres,ton)) appliquer(ton);}catch{}
});

// 4. Galerie et prix. Les actions portent un identifiant, jamais un tarif recopié.
for(const [type,fiche] of Object.entries(scenes)) {
  const b=document.createElement('button');
  b.className='exemple';
  b.innerHTML='<span class="feuille"></span><span class="nom"></span><small></small>';
  b.firstChild.append(affiche(fiche.exemple,type,fiche.encre));
  b.querySelector('.nom').append(fiche.exemple);
  b.querySelector('.nom').insertAdjacentHTML('beforeend',glyphe);
  b.lastChild.textContent=fiche.nom+' · Essayer en haut';
  b.addEventListener('click',()=>{
    if(!lieu.value.trim() || exempleAutomatique) {
      lieu.value=fiche.exemple;
      exempleAutomatique=true;
    }
    if(!valide(lieu)) return;
    appliquer(fiche.encre);
    try{localStorage.setItem('escale.encre.v1',encre);}catch{}
    composer(type);
    $('titre-apercu').focus({preventScroll:true});
  });
  $('exemples').append(b);
}
for(const [key,fiche] of Object.entries(offres)) {
  if(!fiche.action) continue;
  const article=document.createElement('article');
  article.className='carte '+(key==='papier'?'aplat':'papier');
  article.innerHTML='<h3></h3><span class="montant"></span><p></p><button class="cadre"></button>';
  article.querySelector('h3').textContent=fiche.nom;
  article.querySelector('.montant').textContent=fiche.prix;
  article.querySelector('p').textContent=fiche.texte;
  const b=article.querySelector('button');
  b.textContent=fiche.action;
  b.insertAdjacentHTML('beforeend',glyphe);
  if(key==='svg') b.dataset.composer='';
  else b.dataset.demande=key;
  $('gamme').append(article);
}
function editer(){
  lieu.focus({preventScroll:true});lieu.select();montrer(composition);
}
document.querySelectorAll('[data-composer]').forEach(b=>b.addEventListener('click',editer));

// 5. Le formulaire suit le bouton choisi. Export local seulement.
function fermer(restaurer=true) {
  demande.hidden=true;
  if(restaurer && origine?.isConnected && origine.getClientRects().length){
    origine.focus({preventScroll:true});montrer(origine);
  }
}
function ouvrir(b){
  origine=b;
  offre=b.dataset.demande;
  const cible=b.closest('footer')?'contact-bas':b.closest('#formats')?'contact-prix':'contact-haut';
  $(cible).append(demande);
  $('offre').textContent=offres[offre].nom;
  $('prix').textContent=offres[offre].prix+' · Démonstration locale';
  $('destination').value=lieu.value.trim();
  $('illustration').value=scene;
  $('detail').required=offre==='special';
  $('aide-detail').textContent=offre==='special'?'(dimensions et quantité)':'(facultatif)';
  $('retour').textContent='';
  for(const id of ['detail','mail','destination']) erreur($(id));
  demande.hidden=false;
  const premier=$('destination').value?$('detail'):$('destination');
  premier.focus({preventScroll:true});
  montrer(demande);
}
document.querySelectorAll('[data-demande]').forEach(b=>b.addEventListener('click',()=>ouvrir(b)));
$('fermer').addEventListener('click',()=>fermer());
$('destination').addEventListener('input',()=>synchroniser($('destination'),lieu));
$('illustration').addEventListener('change',e=>{
  choisir(e.target.value);
  if($('debut').classList.contains('ouvert')) dessiner();
  $('retour').textContent='';
});
demande.addEventListener('submit',event=>{
  event.preventDefault();
  if(!valide($('destination'))) return;
  if($('detail').required && !$('detail').value.trim()) return erreur($('detail'),'Indiquez le format et la quantité souhaités.');
  if(!$('mail').validity.valid) return erreur($('mail'),'Vérifiez votre adresse, par exemple vous@exemple.fr.');
  const lignes=['Démonstration locale · Demande à partager',offres[offre].nom+' · '+offres[offre].prix,
    $('destination').value.trim(),scenes[scene].nom,'Encre '+encres[encre].nom,$('detail').value.trim(),$('mail').value.trim()];
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([lignes.filter(Boolean).join('\n')],{type:'text/plain;charset=utf-8'}));
  a.download='demande-escale.txt';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
  $('retour').textContent='Fichier préparé. Vous pouvez le partager vous-même.';
});
demande.noValidate=true;

// 6. Aide de proximité, menu et clavier.
const menu=$('menu'), nav=$('navigation'), info=$('info'), aide=$('precision');
function navigation(on){
  menu.setAttribute('aria-expanded',String(on));
  menu.textContent=on?'Fermer':'Menu';
  nav.classList.toggle('visible',on);
}
menu.addEventListener('click',()=>navigation(!nav.classList.contains('visible')));
nav.addEventListener('click',()=>navigation(false));
document.addEventListener('focusin',e=>{
  if(nav.classList.contains('visible') && !e.target.closest('#menu,#navigation')) navigation(false);
});
function expliquer(on){aide.hidden=!on;info.setAttribute('aria-expanded',String(on));}
let epingle=false,delai;
function cacher(){epingle=false;clearTimeout(delai);expliquer(false);}
function quitter(){if(!epingle) delai=setTimeout(cacher,180);}
for(const el of [info,aide]){
  el.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){clearTimeout(delai);expliquer(true);}});
  el.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse') quitter();});
}
info.addEventListener('focus',()=>{if(info.matches(':focus-visible')) expliquer(true);});
info.addEventListener('blur',cacher);
info.addEventListener('click',()=>{epingle=!epingle;expliquer(epingle);});
document.addEventListener('click',e=>{
  if(!e.target.closest('#info,#precision')) cacher();
  if(!e.target.closest('#menu,#navigation')) navigation(false);
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape') return;
  if(!aide.hidden){cacher();return;}
  if(nav.classList.contains('visible')) {navigation(false);menu.focus();return;}
  if(!demande.hidden) fermer();
});
```

---

# FICHIER : assets/escale/voilier.svg

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 620">
<defs>
 <linearGradient id="soleil" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#ffdb9c"/><stop offset="1" stop-color="#ffdb9c" stop-opacity=".12"/></linearGradient>
 <linearGradient id="eau"><stop stop-color="#ffdb9c"/><stop offset="1" stop-color="#ffdb9c" stop-opacity="0"/></linearGradient>
 <clipPath id="disque"><circle cx="75" cy="185" r="139"/></clipPath>
 <pattern id="lignes" width="14" height="8" patternUnits="userSpaceOnUse"><rect width="14" height="4" fill="#ffdb9c"/></pattern>
 <pattern id="traits" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(20)"><rect width="3.5" height="7" fill="#ffdb9c"/></pattern>
</defs>
<g fill="#ffdb9c">
<g clip-path="url(#disque)"><path d="M0 0h235v244H0z" fill="url(#soleil)"/><path fill="url(#lignes)" d="M0 162h234v78H0z" opacity=".5"/></g>
<path d="M0 182l60 7 24 13 19-1 58 31H0zM0 235h330v3H0zm0 11h218v2H0z" fill="url(#eau)"/>
<path d="M0 195l60 19 19 13 16 5H0z"/>
<path d="M60 250h97l-20 4H60zM7 258h139l-34 4H16zm39 11h108l-24 3H60zm-27 10h87l-15 4H25zm27 12h72l-7 3H60zM9 298h72l-24 3H10zm56 11h64l-14 3H71zm-12 9h37l-5 3H48zm-12 11h92l-40 3H28zm40 10h69l-14 4H92zm-59 7h79l-24 4H25zm45 9h105l-9 4H37z"/>
<path d="M161 380h173l-30 17H185Zm77-241h4l2 239h-5Zm-1 4-51 9 51 5zM229 172q-6 95-65 185 32-6 67 10z"/>
<path d="m248 166 77 198q-28-9-77 2c28-43 22-137 0-200z"/>
<path d="M252 237q11 76-5 121l1-113zM171 360l55 15h-57Zm77 12q42-12 72-4l6 6h-78Zm-16-224-87 224 3 1 85-219z"/>
<path fill="url(#eau)" d="M0 403h418v4H0zm28 13h344v4H28zm65 17h221v3H93zm-93 8h221v3H0zm117 13h219v3H117zm-117 9h376v3H0zm0-76h145v3H0zm39-13h75v4H39z"/>
<path fill="url(#lignes)" opacity=".6" d="M161 402h168l-37 16 11 15-55 25 23 15-46-13-12-24-24-2z"/>
<path d="M0 412l61 33 27 36 55 8 26 41 86 17 62 75H0z" fill="url(#traits)"/>
<path d="M0 405l66 36 25 37 52 8 28 39 73 14 41 24-46-10-79-10-41-31-31-8-33-42L0 450Zm0 78 33 6 36 50 47 16 44 65H92l-40-52L0 549Zm154 79 61 18 44 40h-39l-50-50Z"/>
<path d="M205 58q19-10 37 3 10-22 39-20-26 4-37 28-18-13-39-11zm72 39q17-7 27 3 7-14 22-12-12 2-21 17-13-9-28-8z"/>
</g></svg>
```

---

# FICHIER : assets/escale/phare.svg

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 425 740">
<defs>
  <pattern id="p" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="4" height="8" fill="#ffdb9c"/></pattern>
  <pattern id="q" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(-26)"><rect width="3" height="9" fill="#ffdb9c"/></pattern>
  <linearGradient id="brume"><stop stop-color="#ffdb9c" stop-opacity="0"/><stop offset="1" stop-color="#ffdb9c"/></linearGradient>
  <linearGradient id="mur"><stop stop-color="#ffdb9c"/><stop offset=".67" stop-color="#ffdb9c"/><stop offset="1" stop-color="#ffdb9c" stop-opacity=".36"/></linearGradient>
  <path id="roc" d="M54 691l40-70 24-12 11-35 41-35 18-47 39-15 18-30 34-21 29-30 28 10 22-6 18 17 50-34v360H0l15-30Z"/>
  <path id="cypres" d="M0 0q-1-52-3-55c-15-4-7-23-15-40l3-6-5-30 5-6-2-12 6-12q5-13 6-36l6-15q12 42 10 58l4 4-1 9 7 23-3 13 3 16-9 31-6 5 2 51Z"/>
  <mask id="fen"><rect width="425" height="740" fill="#ffdb9c"/><g fill="black">
  <path d="M270 255v-21a5 5 0 0 1 10 0v21zm-5 68v-25a6 6 0 0 1 12 0v25zm-11 105v-39a11 11 0 0 1 22 0v39zM250 183h57l2 16h-65z"/>
  <path d="m252 264 57 3 4 16-65-4zm-11 70 76 1 4 21-85-1z"/></g></mask>
</defs>
<g fill="#ffdb9c">
<path fill="url(#brume)" opacity=".6" d="M1 43l266 84v15L2 168Z"/>
<path d="M279 82V34h4v48zm2-38q24-16 51-5-26-3-51 15zM248 115l9-7q4-17 23-23 17 5 25 23l8 8zm9 7h6v27h-6zm43 0h5v27h-5zm-31 0h5v27h-5zm20 0h5v27h-5zM239 157h84l-4 10-12 6h-56l-10-6z"/>
<circle cx="281" cy="80" r="6"/><circle cx="282" cy="135" r="6"/>
<g fill="none" stroke="#ffdb9c" stroke-width="3.5"><path d="M241 158v-16h80v16m-71-15v15m61-15v15m-48-15v15m32-15v15m-14 0v-14"/></g>
<path fill="url(#mur)" mask="url(#fen)" d="M254 173h52l24 240-38 27-72 19q24-120 34-286Z"/>
<path d="M300 178l24 235 6-5-25-232zM257 205l-6 54 8-53zM247 286l-5 39 9-39z"/>
<use href="#cypres" transform="translate(405 427) scale(1.14 1.38)"/><use href="#cypres" transform="translate(369 415) scale(.68 .82)" opacity=".72"/>
<use href="#cypres" transform="translate(204 498) scale(.56 .72)"/>
<use href="#roc" fill="url(#p)" opacity=".8"/>
<path d="M0 734l52-46 46-71 17 2 17-46 41-36 17-51 37-13 17-29 33-17 36-35 30 16 27-11 14 13 41-30v26l-38 18-36 39-27-15-55 64-42 14-25 55-53 28-9 31-30 3-60 77z"/>
<path fill="url(#q)" d="M398 425l-27 97-47 48-30 13-67 91-68 44-2 22h268V408z"/>
<path d="M77 740l32-42 38-19 37-37 7-29 61-70 26-11 23-24-50 85-22 4-41 68-27 16-36 59zm169 0 70-67 22-41 47-42 40-65v69l-37 19-42 63-28 8-27 56z"/>
<path d="M132 121q23-9 37 1 6-19 31-21-18 5-29 29-16-12-39-9zm-60 51q13-10 28-5 2-11 23-17-15 6-21 23-15-8-30-1zM188 59q17-4 26 6 8-14 24-10-14 1-23 15-11-11-27-11z"/>
</g></svg>
```

---

# FICHIER : assets/escale/soleil.svg

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 40"><rect width="48" height="40" rx="7" fill="#074e48"/><g stroke="#ffdda8" fill="#ffdda8" stroke-width="2"><path d="M4 26h40M9 31h30m-23 5h16M24 3v4M13 5l2.5 4m-10 4 4 2M35 5l-2.5 4m10 4-4 2M2 20h5m34 0h5"/><path d="M11 23a13 13 0 0 1 26 0Z"/></g></svg>
```

---

# FICHIER : assets/escale/pointer.svg

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="22" height="28" viewBox="0 0 22 28">
  <path d="M3 2.5v19l4.7-4.6 3.6 8.3 3.9-1.7-3.6-8.1h6.7Z"
        fill="#161619" stroke="white" stroke-width="1.65" stroke-linejoin="round"/>
</svg>
```

---

# FICHIER : assets/escale/hand.svg

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="26" height="30" viewBox="0 0 26 30">
  <path d="M8 15.5V4a2 2 0 0 1 4 0v7a2 2 0 0 1 4 0v1.5a2 2 0 0 1 4 0V14a2 2 0 0 1 4 0v5c0 3-2.5 5.5-2.5 8.5H10c0-2-1.5-3-3-5L2.4 16a2.1 2.1 0 0 1 3.1-2.8Z"
        fill="#161619" stroke="white" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M12 10.5v4m4-3v4m4-2.5v3.5" fill="none" stroke="white" stroke-width="1.4" stroke-linecap="round"/>
</svg>
```

---

# FICHIER : assets/escale/text-cursor.svg

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="18" height="26" viewBox="0 0 18 26">
  <defs>
    <path id="beam" d="M5 3Q9 3 9 6Q9 3 13 3M9 6V20M5 23Q9 23 9 20Q9 23 13 23"/>
  </defs>
  <g fill="none" stroke-linecap="round">
    <use href="#beam" stroke="white" stroke-width="4"/>
    <use href="#beam" stroke="#111322" stroke-width="2"/>
  </g>
</svg>
```
