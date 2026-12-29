# Design : « Le classeur »

Portfolio clair, typographie très grande, une seule couleur d’accent, matière papier. `app/globals.css` fait foi.

## Couleurs
| Jeton | Valeur | Usage |
|---|---|---|
| `--paper` | `#faf9f6` | Fond |
| `--ink` | `#1c1716` | Texte, filets, bas de page |
| `--brick` | `#a92c27` | Seul accent : titres, boutons principaux, surligneur |
| `--kraft` | `#e9e4da` | Dossier « Devis » |
| `#bfa98a` | | Dossier « Tests », avec grain |
| `--mute` | `#5f5752` | Texte secondaire |

## Typographie
Anton en capitales pour les titres, Instrument Sans pour le texte, Space Mono en petites capitales pour les étiquettes.

## Matière
Grain sur toute la page, feuille pliée (`public/papier.jpg`) derrière l’accueil, photo en polaroïd avec trombone.

## Projets
Quatre dossiers empilés au même endroit. Un clic sur un onglet fait passer le dossier devant.

## Mouvement
Entrée du titre et de la photo (GSAP), apparition du dossier choisi, surligneur sur le diplôme. Tout est désactivé ou instantané avec « réduire les animations ».
