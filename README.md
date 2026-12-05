# Salsabil Tech — Bot WhatsApp

Ce dossier contient **tous les fichiers mis a jour** de ton bot :
multi-langue (FR/EN/AR/ES), Restaurants Halal, Bornes de Recharge,
Mosquees + Horaires de Priere, Voyage (affiliation), configuration
centralisee, et le logo.

⚠️ Important : tu as **deja** un projet BACKEND qui fonctionne (avec
`models/Restaurant.js`, `CGU.md`, `RGPD.txt`, ton `.env` rempli, et
`node_modules`). Ce zip ne remplace PAS tout ton projet : tu dois
juste copier les fichiers ci-dessous par-dessus, sans toucher au reste.

## Contenu de ce zip

```
BACKEND/
├── index.js                       (a remplacer)
├── i18n.js                        (nouveau)
├── config.js                      (nouveau)
├── package.json                   (reference uniquement, voir plus bas)
├── .env.example                   (reference, ne remplace PAS ton .env)
├── utils/
│   └── geo.js                     (nouveau)
├── services/
│   ├── placesService.js           (nouveau)
│   ├── voyageService.js           (nouveau)
│   ├── prayerTimesService.js      (nouveau)
│   └── restaurantsService.js      (identique au tien, fourni pour reference)
└── assets/
    ├── logo-salsabil-tech.svg     (logo vectoriel)
    └── logo-salsabil-tech.png     (logo en image, 1024x1024)
```

## Etapes dans le terminal (a faire une seule fois)

### 1. Se placer dans ton projet existant

```powershell
cd C:\Users\lahce\OneDrive\Bureau\BACKEND
```

### 2. Sauvegarder ton ancien index.js par securite

```powershell
copy index.js index.OLD.js
```

### 3. Copier les nouveaux fichiers de ce zip dans ton projet

Extrais le zip telecharge, puis copie chaque fichier dans le meme
dossier relatif de ton BACKEND (index.js a la racine, i18n.js a la
racine, config.js a la racine, les fichiers de services/ dans ton
dossier services/, geo.js dans un nouveau dossier utils/, et le
dossier assets/ a la racine).

Si tu preferes tout faire depuis l'explorateur Windows, c'est aussi
tres bien — glisse-depose simplement les fichiers aux bons endroits.

### 4. Verifier / completer ton fichier .env existant

Ouvre ton `.env` (celui qui existe deja, ne le supprime pas) :

```powershell
notepad .env
```

Ajoute a la fin les nouvelles lignes suivantes (regarde
`.env.example` fourni pour la liste complete et les commentaires) :

```
RAYON_RECHERCHE_KM=20
NB_RESULTATS_MAX=9
METHODE_HORAIRES_PRIERE=3
LANGUE_PAR_DEFAUT=EN
BOOKING_AFFILIATE_ID=ton_aid_booking
EXPEDIA_AFFILIATE_URL=ton_lien_affilie_expedia
UBER_REFERRAL_URL=https://m.uber.com/ul/
BOLT_REFERRAL_URL=ton_lien_bolt
CHEMIN_CGU=CGU.md
CHEMIN_RGPD=RGPD.txt
```

Sauvegarde et ferme.

### 5. Verifier que les dependances sont bien installees

Ton projet devrait deja avoir tout, mais au cas ou :

```powershell
npm install
```

### 6. Lancer le bot

```powershell
node index.js
```

Tu dois voir dans le terminal :
```
[Serveur Salsabil] HTTP actif et securise sur le port 5001
[WhatsApp] Salsabil Tech en ligne et pret !
[restaurantsService] Connecte a MongoDB
```

### 7. Tester sur WhatsApp

Envoie `menu` a ton numero de bot et verifie que les 5 options
repondent correctement (Restaurants, Bornes, Mosquees + Horaires de
Priere, Voyage, Mentions Legales).

## Utiliser le logo

- `assets/logo-salsabil-tech.png` : a utiliser comme photo de profil
  du compte WhatsApp Business (Parametres > Profil > changer la
  photo), ou sur ton site / reseaux sociaux.
- `assets/logo-salsabil-tech.svg` : version vectorielle, modifiable
  a l'infini sans perte de qualite (utile pour un futur site web).

## En cas de probleme

Si `node index.js` affiche une erreur au demarrage, envoie une
capture du terminal complet -- l'erreur precise indique toujours
quel fichier ou quelle variable pose probleme.
