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
