# Encadreur — cadres & signatures photo

Petite application web (100 % locale, hors ligne, installable) pour ajouter des cadres personnalisables et votre signature à vos photos, puis les exporter en JPEG ou PNG. Aucune image n'est envoyée sur Internet : tout est calculé dans le navigateur.

## Ce qu'elle fait
- **Rogner, façon Lightroom** (premier onglet, touche R sur PC), sans jamais modifier la photo d'origine ; retouches, masques et flou restent en place si vous recadrez après :
  - **Recadrer** : libre ou aux formats 1:1, 4:5, 3:4, 2:3, 5:7, 9:16, A4 ou personnalisé, portrait / paysage ; règle de redressement au dixième de degré avec **Auto** ; quarts de tour, miroirs ; repères (tiers, nombre d'or, diagonales, grille) ; même format pour toutes les photos en un geste.
  - **Perspective** : Niveau, Vertical et Complet automatiques, mode **Guidé** (tracez 2 à 4 traits sur des lignes qui devraient être droites), réglages vertical, horizontal, proportions et échelle. Le cadre se resserre pour ne jamais montrer de coin vide.
  - **Objectif** : distorsion (barillet / coussinet), vignettage, franges rouge / cyan et bleu / jaune.
- **Retouche du visage** (détection automatique, 478 points, plusieurs visages) : lissage de la peau avec texture préservée (pores, grain), teint, éclat, anti-brillance, correcteur d'imperfections au doigt ; yeux (blanc de l'œil, éclat et couleur des iris, netteté du regard, yeux rouges, cernes) ; bouche (dents, rouge à lèvres, brillance, volume, sourire) ; nez et forme du visage en manuel uniquement ; 5 retouches en un geste avec intensité (Naturel, Pro, Éclat, Glamour, Doux), **sans jamais modifier la forme du visage** ; chaque retouche (peau, yeux, dents, lèvres, forme, cheveux) s’active ou se désactive séparément.
- **Cheveux** : sélection automatique (affinable au pinceau), couleur avec éclaircissement, dégradé racines → pointes, lissage anti-frisottis, brillance.
- **Filtres façon Lightroom** : 61 filtres en 9 familles, dont **16 looks Portrait pro** (Corporate, Naturel pro, Chaleureux, Éditorial net, Nuancé, Caractère, Luxe, Film doux, Chrome, Teal & Orange, Moody, Fashion, Low-key, High-key, N&B Fine Art, Fine Art mat) avec description, curseur d'intensité et « Réinitialiser le look ». Recherche, **favoris**, et vos filtres perso : enregistrer, renommer, dupliquer, supprimer, **exporter / importer en .json** (pour passer de l'iPhone au PC). Les noms de marques indiquent une inspiration de rendu, pas un profil officiel.
- **Réglages photo** : Lumière (exposition, contraste, hautes lumières, ombres, blancs, noirs) ; Couleur (**pipette et balance des blancs auto**, température avec équivalent ≈ Kelvin, teinte, vibrance, saturation, **protection des tons chair**, noir et blanc) ; **Courbes** (RVB + rouge, vert, bleu, points déplaçables, histogramme, préréglages) ; **TSL / couleur sélective** (ou mélange N&B) ; **Balance des couleurs** (ombres, tons moyens, hautes lumières + balance) ; **Détail** (texture, clarté, correction du voile, netteté, réduction du bruit luminance et couleur) ; Effets (halo, effet mat, vignettage, grain). Calcul sur la carte graphique (WebGL) : aperçu en direct, export en pleine définition.
- **Flou d'objectif** (onglet Filtres → Flou), avec **IA locale** en option :
  - **Détourage par IA** : contour précis du sujet (cheveux, doigts, objets tenus) et **vraie profondeur** de la scène, calculés par la carte graphique de l'appareil. À activer une fois (≈ 65 Mo), puis automatique et hors connexion.
  - Mise au point sur le **sujet**, sur **une seule personne** quand il y en a plusieurs, sur un **point** (tout ce qui est à la même distance devient net) ou une **bande** (effet miniature) ; quantité, progression avec la distance, contour resserré ou élargi.
  - **Formes de bokeh** (rond, bulle, 5 ou 6 lames, cœur, étoile), éclat des points lumineux, **déformations** (œil de chat, tourbillon, anamorphique, zoom, mouvement), grain, carte de profondeur affichable, 9 rendus prêts.
  - Sans l'IA : détection rapide du sujet et profondeur simulée.
- **Historique complet** (bouton horloge) : chaque opération — recadrage, curseur, filtre, trait de pinceau, point de correction, cadre, signature, photo retirée — est nommée et listée. Annuler / rétablir en série (↶ ↷, Ctrl+Z / Ctrl+Maj+Z), **revenir à une étape**, ou **annuler une seule opération** sans toucher aux suivantes, puis la rétablir.
- **Masques locaux** : sujet et arrière-plan détectés automatiquement (exposition, température, saturation du fond), masque corrigeable au pinceau et affichable en couleur ; **pinceau libre** pour éclaircir / assombrir une zone (dodge & burn), sa saturation et sa température.
- **Avant / après** : touchez le bouton Comparer pour une vue partagée avec séparation déplaçable ; maintenez-le pour voir l'original. **Zoom** : pincer à deux doigts, double-toucher, molette ou boutons − / + / Ajuster ; déplacement à un doigt (à deux doigts quand un pinceau est actif).
- **36 préréglages** : Simple (bordures, ombre portée, polaroid, carré / Insta 4:5), Galerie (cadre noir, noyer, chêne, blanc, doré, alu, murs colorés, tirage suspendu à pinces), Infos (bandeau façon appareil photo avec les données EXIF), Flou (fond flouté, story 9:16), Pellicule (35 mm).
- **Tout est réglable** : format de sortie (libre, 1:1, 4:5, 9:16…), marges, bordures, épaisseur / matière / couleur du cadre, passe-partout, fond (couleur, texture, éclairage), ombre (intensité, douceur, distance, direction), textes et légendes avec les données de la photo ({appareil}, {reglages}, {date}…). Les couleurs dominantes de la photo sont proposées automatiquement.
- **Signatures** : import PNG ou JPG (mémorisées sur l'appareil), suppression du fond blanc ou noir, recoloration, **17 modes de fusion façon Photoshop** (Produit, Superposition, Incrustation, Lumière tamisée…), opacité, rotation, ombre, 9 positions ou glisser / pincer directement sur l'aperçu. Textes libres aussi.
- **Mes styles** : enregistrez une combinaison cadre + signature et réappliquez-la en un geste.
- **Agrandissement par IA** (Export → Agrandir ou Imprimer) : ×1,5 à ×4, calculé par la carte graphique de l'appareil. Curseur « naturel ↔ net », essai sur un détail avant d'exporter. ≈ 3 Mo à télécharger au premier usage.
- **Impression** : 10×15 à A0, 4×3 m ou sur mesure ; résolution (dpi) et profil sRGB écrits dans le fichier ; JPEG, PNG ou TIFF ; fond étendu à la feuille, image recadrée ou marges blanches ; pastille verte / orange / rouge selon la qualité que permet la photo.
- **Reprise automatique** : photos, retouches, masques et historique sont retrouvés à la réouverture. « Nouveau travail » (bouton horloge) efface tout de l'appareil.
- **Par lot** : plusieurs photos à la fois, export de toutes (partage iPhone ou fichier .zip).
- **Export** JPEG (qualité réglable), PNG ou TIFF, en taille originale, pour le web (4096, 2048 ou 1080 px), agrandi ou au format papier, avec **nom de fichier personnalisable** ({nom}, {n}, {date}). Une éventuelle réduction de dimension (limite mémoire de l'iPhone) est signalée.

## Mettre en ligne sur GitHub Pages
1. Sur github.com, créez un dépôt **public**, par exemple `encadreur`.
2. Décompressez le zip, puis dans le dépôt : **Add file → Upload files** → **choose your files** et sélectionnez **tous les fichiers du dossier d'un coup** (24 fichiers, aucun sous-dossier). Validez avec **Commit changes**.
   - Sur iPhone : touchez le zip dans l'app Fichiers pour le décompresser ; dans le sélecteur de GitHub, touchez **Sélectionner** pour cocher plusieurs fichiers.
   - N'envoyez pas le zip lui-même : GitHub ne le décompresse pas.
3. **Settings → Pages** → *Source* : **Deploy from a branch**, branche `main`, dossier `/ (root)` → **Save**.
4. Une à deux minutes plus tard, l'app est en ligne sur `https://VOTRE-COMPTE.github.io/encadreur/`.

## L'installer sur iPhone
Ouvrez le lien dans **Safari** → bouton **Partager** → **« Sur l'écran d'accueil »**. L'app s'ouvre ensuite en plein écran, comme une app normale, et fonctionne sans connexion.
Pour enregistrer une image exportée dans Photos : **Enregistrer / Partager** → **« Enregistrer l'image »**.

## Sur ordinateur (PC ou Mac)
Utilisez l'adresse en ligne plutôt que le fichier `index.html` : **https://andriamananjarah-dev.github.io/encadreur/**
- Ouvrez-la dans **Chrome** ou **Edge** (Safari et Firefox marchent aussi) et ajoutez-la à vos favoris.
- Pour l'avoir comme une vraie application (fenêtre à part, raccourci sur le bureau / dans le menu Démarrer, hors ligne) : **Chrome** → icône d'installation à droite de la barre d'adresse (ou menu ⋮ → Caster, enregistrer et partager → Installer…) ; **Edge** → menu ⋯ → Applications → Installer ce site en tant qu'application ; **Safari sur Mac** → Fichier → Ajouter au Dock.
- Pourquoi pas le fichier local : ouvert directement (`file://`), le navigateur bloque le chargement des modèles de détection et le mode hors ligne. Les cadres et filtres fonctionnent, mais pas la retouche du visage, les masques ni le flou sur le sujet.

## Mettre à jour vers la v1.7.0
Dans le dépôt : **Add file → Upload files**, puis envoyez ces fichiers et validez (**Commit changes**) :
- à remplacer : `index.html`, `sw.js`, `README.md`
- si vous venez de la v1.5.0, ajoutez aussi `ia-agrandir.bin`

Les autres fichiers ne changent pas. Pour vos propres modifications ensuite, changez le numéro dans `sw.js` (`const CACHE = 'encadreur-v1.7.0'` → `v1.7.1`) pour que les appareils déjà installés récupèrent la nouvelle version.
Sur l'iPhone, fermez complètement l'app (balayez sa carte vers le haut), puis rouvrez-la avec une connexion : la nouvelle version se charge. Sur ordinateur, rechargez la page (ou rouvrez l'app installée).
Pour renommer l'app : modifiez `name` / `short_name` dans `manifest.webmanifest` et la balise `<title>` de `index.html`.

## Bon à savoir
- La retouche du visage, des cheveux et les masques sujet / fond utilisent la détection hors ligne de Google (MediaPipe, licence Apache 2.0) : au premier usage, l'app télécharge environ 16 Mo depuis votre site GitHub, puis tout fonctionne sans connexion. Elle ne marche pas en ouvrant `index.html` directement depuis l'ordinateur : passez par l'adresse GitHub Pages.
- **IA locale** : elle s'active dans Flou (ou Masques). Les fichiers viennent de votre site GitHub, sont vérifiés, puis gardés sur l'appareil ; vos photos ne partent nulle part. Il faut un navigateur avec WebGPU : **Chrome ou Edge à jour** sur PC, **iOS 26 ou plus récent** sur iPhone. Sans WebGPU, un PC calcule sur le processeur (environ une minute par photo) ; un iPhone plus ancien garde la détection rapide.
- À la première utilisation, l'app vérifie sur une image d'essai que la carte graphique calcule juste ; sinon elle change de moteur toute seule. Si un téléphone manque de mémoire, elle passe en mode allégé (vraie profondeur, détourage rapide).
- L'IA peut se tromper (objet collé au sujet, mèches très fines, verre) : zoomez, ajustez « Contour du sujet » ou corrigez au pinceau dans Masques. Low-key et High-key restent des simulations de postproduction.
- **Reprise automatique** : une copie de vos photos et de vos réglages reste dans le navigateur de l'appareil, nulle part ailleurs. Sur un ordinateur partagé, touchez « Nouveau travail » en partant, ou désactivez la reprise (bouton horloge). Un seul onglet enregistre à la fois.
- **Agrandissement** : l'IA redessine des contours plausibles, elle ne retrouve pas un détail absent de la photo. Sans carte graphique compatible (WebGPU), le calcul est long : il est alors désactivé par défaut et l'agrandissement est simple.
- **Corrections d'objectif** : elles se règlent à la main. Il n'y a pas de profil automatique par objectif, car les JPEG ne contiennent pas les mesures nécessaires.
- Le redressement automatique cherche des lignes nettes (murs, fenêtres, horizon). S'il n'en trouve pas, utilisez la règle ou le mode Guidé.
- Le zoom s'appuie sur un aperçu de 2048 px ; l'export, lui, est calculé en pleine définition.
- Si un fichier manque (par exemple une icône), l'app fonctionne quand même ; seule l'icône d'écran d'accueil serait remplacée par une capture de la page.
- Signatures et styles sont gardés dans le navigateur de chaque appareil. Sur iPhone, l'app installée a son propre stockage, séparé de Safari.
- Safari sur iPhone limite une image à environ 16,7 mégapixels : un export plus grand est réduit automatiquement. Pour l'impression, la taille en centimètres reste exacte et la résolution baisse un peu (A3 : 294 dpi au lieu de 300).
- Les photos HEIC de l'iPhone sont converties en JPEG automatiquement à l'import. Sur PC, Chrome et Edge ne lisent pas le HEIC.
- Les polices sont celles du système (la « Calligraphie » utilise Snell Roundhand sur iPhone et Mac, Segoe Script sur Windows), donc un texte peut légèrement changer d'aspect d'un appareil à l'autre.

## Licences des composants
- Détourage : **BiRefNet-lite** — licence MIT, © 2024 ZhengPeng — https://github.com/ZhengPeng7/BiRefNet
- Profondeur : **Depth Anything V2 Small** — licence Apache 2.0 — https://github.com/DepthAnything/Depth-Anything-V2
- Agrandissement : **Real-ESRGAN** (modèle general-x4v3) — licence BSD 3-Clause, © 2021 Xintao Wang — https://github.com/xinntao/Real-ESRGAN
- Calcul de secours : **ONNX Runtime Web 1.31.1** — licence MIT, © Microsoft Corporation — https://github.com/microsoft/onnxruntime
- Visage et silhouette rapide : **MediaPipe** — licence Apache 2.0, © Google — https://github.com/google-ai-edge/mediapipe

Modifications apportées aux modèles : poids convertis en 8 bits et graphe de calcul simplifié pour tourner dans un navigateur ; les poids d'origine ne sont pas réentraînés.
Texte de la licence MIT (BiRefNet, ONNX Runtime) : *Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions: The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software. THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.*
Texte de la licence Apache 2.0 : https://www.apache.org/licenses/LICENSE-2.0
Texte de la licence BSD 3-Clause (Real-ESRGAN, Copyright (c) 2021, Xintao Wang, All rights reserved) : *Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met: 1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer. 2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution. 3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission. THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.*

L'idée d'un agrandissement pour l'impression vient d'AIsary, de Toky Rakotomalala (https://github.com/trakotomalala-droid/aisary) ; aucun code n'en est repris.
