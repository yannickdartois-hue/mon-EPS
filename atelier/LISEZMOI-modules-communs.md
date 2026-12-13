# Modules communs des applis EPS (« cœur commun », étape 1)

Les fichiers communs (séance du jour par QR, mode d'emploi, mises à jour, sauvegardes protégées, rappel de sauvegarde, avatars, pouls…) ont **un seul original**, ici dans `atelier/`. Chaque appli garde **sa propre copie** : elle reste autonome et portable seule (par activité), et une erreur dans une appli ne touche pas les autres.

**Ne jamais modifier une copie dans une appli.** Modifier l'original ici, puis, depuis le dossier qui contient tous les clones :

```
python3 mon-EPS/atelier/synchroniser.py              # vérifier (rien n'est modifié)
python3 mon-EPS/atelier/synchroniser.py --appliquer  # recopier + augmenter les versions des sw.js
```

Ensuite : tester les applis modifiées, puis un commit par dépôt. La liste des applis et des modules est en tête du script.

| Original | Rôle | Applis |
|---|---|---|
| `applis-eleves/eps-code.js` | Séance du jour par QR (v2 : plus de code tapé) | élèves + profs |
| `applis-eleves/eps-avatars.js` | Avatars des messages | élèves + profs |
| `applis-eleves/eps-rappel.js` | Rappels élèves | élèves |
| `applis-eleves/eps-pouls.js` | Prise de pouls assistée | demi-fond, step |
| `applis-eleves/eps-cours.js` | Aides de cours (10/12/2026, d'après Musculation v1.7) : « ✓ Enregistré » après chaque saisie, découverte guidée en 3 écrans (une fois par téléphone), ligne « ▶ À faire », carte « 📤 Fin de cours » ; côté prof : QR déjà lu aujourd'hui (2 bips graves), carte « 🔔 Cours du jour » ; 11/12/2026 : QR du cours léger / QR d'inscription (`leger`, `boutonQR`, `surQR`), classe Pronote de chaque élève d'un groupe (`pronoteNote`, `pronoteTag`, `pronoteResume`, colonne « Classe Pronote » des exports `colPronote`) | élèves + profs (musculation-prof aussi depuis le 11/12/2026) |
| `applis-eleves/eps-lecteur.js` | Lecture des QR par la caméra (11/12/2026) : décodeur intégré du téléphone (Android), caméra haute définition, jsQR sur l'image entière / le centre / le négatif, messages clairs (caméra refusée, occupée, navigateur de Snapchat ou d'Instagram), conseils après 6 s et « Le QR ne passe pas ? Code du professeur » après 10 s. Utilisé par `scan.js` et par la musculation (`app.js`, `prof.js`) | élèves + profs + musculation |
| `applis-eleves/eps-sifflet.js` | Coup de sifflet + vibration des chronos (1 coup départ / mi-course / reprise, 3 coups fin), question oui/non au premier chrono | demi-fond, step, cross training, musculation, badminton, tennis de table |
| `applis-eleves/eps-seances.js` | Sélecteur de séance « piste » : bouton compact avec point jaune placé selon la séance / nombre de séances, grande piste cliquable dans « Changer de séance » | demi-fond, Step, cross training, badminton, tennis de table, musculation (élèves) |
| `ecran-de-cours/commun/eps-aide.js` | Mode d'emploi, lecture facilitée, partager l'appli (outils prof : « Partager l'appli élève », QR + envoyer / copier le lien, 07/12/2026) | élèves + profs |
| `ecran-de-cours/commun/eps-maj.js` | Bandeau « Nouvelle version » ; numéro de version en petit dans le coin bas-droit de la barre du haut, partout (pastille flottante seulement sans barre), 07/12/2026 ; fenêtre « 📲 Installer l'appli » sur téléphone et tablette quand l'appli n'est pas installée, **à l'ouverture seulement** (13/12/2026 : le bandeau fixe du 12/12 cachait des boutons, ex. « Léa court » en demi-fond), après les autres fenêtres d'ouverture (rappel « téléphone portable »…) ; bouton « Installer » direct sur Android, marche à suivre sur iPhone/iPad, « Plus tard » = le lendemain ; rien en démo, sur ordinateur, en iframe ni dans un navigateur piloté (tests automatiques) ; `data-installer="non"` pour s'en passer et demande de conservation des données (`navigator.storage.persist`), 12/12/2026. Ajout fait en fin de fichier dans chaque copie (copies non remplacées : certaines ont des variantes locales, ex. bord iPad de gym-eleves) | toutes les applis |
| `ecran-de-cours/commun/eps-coffre.js` | Sauvegardes protégées par mot de passe | profs |
| `ecran-de-cours/commun/eps-garde.js` | Rappel de sauvegarde (bandeau rouge) | profs |
| `ecran-de-cours/commun/eps-demo.js` | Bandeau violet horizontal « 🎭 DÉMO · rien n'est enregistré · Quitter », en haut de la page, dans le flux (26/11/2026 : ne recouvre plus le contenu, sans z-index : les fenêtres de l'appli passent au-dessus ; option `data-dans` pour les applis à en-tête fixe : 800 m, Marche 30') | applis avec mode démo, CCF demi-fond |

Musculation (élève et prof) reçoit les mêmes modules communs que les autres applis (sauf les avatars, non utilisés) depuis le 20/11/2026.


## Numéros de version (règle du 10/12/2026, remplace celle du 07/12/2026)

Toutes les applis sont numérotées en **vX.YZ** (nom du cache dans `sw.js`), lu comme un nombre décimal :
- **petit changement : +0,01** (v1.61 → v1.62) ;
- **changement moyen : +0,1** (v1.62 → v1.72) ;
- **changement radical : +1** (v1.72 → v2.0).

On demande toujours le numéro à Yannick avant la mise en ligne. Le numéro s'affiche dans une pastille posée sur le bas du bouton « ? » (`eps-maj.js`). Les numéros en place le 10/12/2026 sont gardés et lus en décimal (v1.6 = 1,60 → petit changement v1.61 ; v1.29 → v1.30).
