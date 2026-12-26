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
