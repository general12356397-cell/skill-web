# Design web

Un skill pour **Claude Code** et **Codex** qui aide à concevoir des sites clairs, avec une vraie idée visuelle, loin du rendu générique qu'on reconnaît tout de suite.

*This skill is written in French.*

[![Veille, une boutique de PC : une pièce noire où seul le PC choisi est allumé](exemple/apercu.jpg)](exemple)

**Veille**, un exemple fait avec le skill. L'idée tient en une phrase : la pièce est noire, le PC qu'on touche s'allume. Pour l'essayer, télécharge le dépôt et ouvre `exemple/index.html`.

## Ce qu'il fait

- **Te laisser choisir le départ.** Une V1 tout de suite, ou une quinzaine de questions sur l'ambiance, les couleurs, la police, les images et les animations.
- **Trouver une idée avant d'assembler des sections.** Une phrase qui décide du fond, du mouvement et du premier écran, puis une grille pour repérer une page interchangeable avant de la montrer.
- **Se faire comprendre au premier regard.** Un métier, une action principale, des mots courants.
- **Écrire les textes.** Titres, boutons, erreurs et confirmations, avec des exemples faibles et leur réécriture.
- **Construire un devis ou une boutique.** Prix avant l'e-mail, panier court, offres qu'on comprend sans rien connaître au sujet.
- **Vérifier.** Téléphone, clavier, erreurs, contraste et vitesse, avec des repères chiffrés.

## Installer

### Codex

Demande à Codex :

```text
$skill-installer installe https://github.com/general12356397-cell/skill-web/tree/main/design-web
```

### Claude Code

Windows, dans PowerShell :

```powershell
git clone https://github.com/general12356397-cell/skill-web.git
New-Item -ItemType Directory -Force "$HOME\.claude\skills" | Out-Null
Copy-Item -Recurse skill-web\design-web "$HOME\.claude\skills\design-web"
```

macOS et Linux :

```bash
git clone https://github.com/general12356397-cell/skill-web.git
mkdir -p ~/.claude/skills
cp -r skill-web/design-web ~/.claude/skills/design-web
```

Ouvre ensuite une nouvelle session.

### Une autre IA

Certaines IA voient la liste des fichiers d'un zip sans pouvoir les lire. Utilise alors [`design-web-complet.md`](design-web-complet.md), qui réunit les règles et le code du modèle dans un seul fichier. Télécharge-le, joins-le à ta conversation, puis écris par exemple :

```text
Lis ce fichier en entier, puis crée un site pour une boutique de fauteuils en suivant ses règles. Commence par me demander si je veux une V1 ou des questions.
```

## L'utiliser

Décris ton site normalement, ou appelle le skill par son nom : `/design-web` dans Claude Code, `$design-web` dans Codex.

```text
Crée la page d'accueil d'un torréfacteur. Propose deux idées vraiment différentes.
```

```text
Ce site fait trop généré. Garde les prix et le parcours, change l'idée.
```

```text
Vérifie cette page sur téléphone et dis-moi ce qui peut casser.
```

Pour un nouveau site, il te demande d'abord comment partir. Tu peux aussi le dire toi-même :

```text
Fais-moi une V1 direct pour mon salon de coiffure.
```

```text
Pose-moi des questions d'abord pour le site de mon garage.
```

## Ce qu'il y a dedans

| Fichier | Contenu |
|---|---|
| [`SKILL.md`](design-web/SKILL.md) | Les règles principales et le chemin à suivre |
| [`questions.md`](design-web/references/questions.md) | Le choix entre V1 et questions, et les quatre séries de questions |
| [`direction-artistique.md`](design-web/references/direction-artistique.md) | Trouver une idée, éviter l'assemblage automatique, faire choisir |
| [`conception.md`](design-web/references/conception.md) | Ordre de page, textes, parcours de demande |
| [`boutiques.md`](design-web/references/boutiques.md) | Offres, prix, panier, compte, téléphone |
| [`verification.md`](design-web/references/verification.md) | Les essais à faire avant de livrer et les repères chiffrés |
| [`remarques.md`](design-web/references/remarques.md) | De vrais retours de propriétaires et la façon d'y répondre |
| [`famille-editoriale.md`](design-web/references/famille-editoriale.md) | La recette du style d'Escale : couleurs, CSS, dessin tramé, version téléphone |
| [`modele-de-site.md`](design-web/references/modele-de-site.md) | Une fiche de projet à dupliquer |
| [`assets/escale`](design-web/assets/escale) | Le modèle de site complet dont le skill se sert, à ouvrir dans un navigateur |
| [`exemple`](exemple) | Veille, l'exemple montré en haut de cette page. Il n'est pas nécessaire au skill |

Veille et Atelier Escale sont des marques fictives. Leurs prix et leurs offres sont des exemples, et rien n'est envoyé.

## Limites

Le skill reflète des goûts précis : premiers écrans forts, peu de mots, un seul sujet. Adapte-le aux tiens. Il guide le travail, il ne remplace pas ton regard ni un essai sur un vrai téléphone.

## Licence

[MIT](LICENSE) pour le skill, le modèle Escale et l'exemple Veille.

Les polices Geist et Instrument Serif gardent leur propre licence, la SIL Open Font License 1.1. Les textes sont dans [`polices/`](design-web/assets/escale/polices).
