const fs = require("fs");

const nouveauRgpd = `POLITIQUE DE CONFIDENTIALITÃ‰ â€“ SALSABIL TECH

DerniÃ¨re mise Ã  jour : [DATE]

1. Collecte : NumÃ©ro WhatsApp pour la session, et la position gÃ©ographique
   uniquement au moment d'une recherche.
2. GPS : TraitÃ© instantanÃ©ment en mÃ©moire pour calculer les restaurants les
   plus proches, JAMAIS stockÃ© en base de donnÃ©es.
3. Partage : Aucune revente de donnÃ©es Ã  des tiers. Les donnÃ©es sont
   hÃ©bergÃ©es chez MongoDB Atlas (sous-traitant technique) et transitent par
   l'infrastructure WhatsApp/Meta pour la conversation elle-mÃªme.
4. Informations alimentaires (halal, etc.) : Salsabil Tech n'affiche, ne
   calcule ni ne vÃ©rifie aucune information relative Ã  la nature halal,
   casher, vÃ©gÃ©tarienne ou Ã  tout autre rÃ©gime alimentaire des
   Ã©tablissements rÃ©fÃ©rencÃ©s. Les informations affichÃ©es (nom, adresse,
   distance) proviennent de sources publiques tierces (notamment
   OpenStreetMap) et ne font l'objet d'aucun traitement ni d'aucune
   qualification par Salsabil Tech. Pour toute information sur la nature
   des plats proposÃ©s, il appartient Ã  l'utilisateur de se renseigner
   directement auprÃ¨s de l'Ã©tablissement ou sur les plateformes publiques
   concernÃ©es (Google Maps, etc.).
5. DurÃ©e de conservation : Les donnÃ©es de session (numÃ©ro WhatsApp,
   langue, catÃ©gorie recherchÃ©e) sont conservÃ©es le temps de l'utilisation
   du Service. Vous pouvez Ã  tout moment demander leur suppression en
   contactant [EMAIL DE CONTACT].
6. Vos droits : ConformÃ©ment au RGPD, vous disposez d'un droit d'accÃ¨s, de
   rectification et d'effacement de vos donnÃ©es, exerÃ§able Ã  tout moment
   en contactant [EMAIL DE CONTACT].
7. Ã‰diteur : [TON NOM / RAISON SOCIALE], [statut juridique], dont le siÃ¨ge
   est situÃ© Ã  [ADRESSE], responsable du traitement des donnÃ©es dÃ©crites
   ci-dessus.
`;

const nouveauCgu = `# Conditions GÃ©nÃ©rales d'Utilisation (CGU) â€” Salsabil Tech

*DerniÃ¨re mise Ã  jour : [DATE]*

## 1. Objet

Les prÃ©sentes CGU rÃ©gissent l'utilisation de l'assistant WhatsApp
"Salsabil Tech" (ci-aprÃ¨s "le Service"), Ã©ditÃ© par [TON NOM / RAISON
SOCIALE], [statut juridique â€” ex : entreprise individuelle /
auto-entrepreneur], SIRET [XXXXXXXXXXXXXX], dont le siÃ¨ge est situÃ© Ã 
[ADRESSE], ci-aprÃ¨s "l'Ã‰diteur".

L'utilisation du Service implique l'acceptation pleine et entiÃ¨re des
prÃ©sentes CGU. Si vous n'acceptez pas ces conditions, merci de ne pas
utiliser le Service.

## 2. Description du Service

Le Service est un assistant conversationnel sur WhatsApp qui :
- recueille la position gÃ©ographique de l'utilisateur, Ã  sa demande et de
  faÃ§on ponctuelle, pour rechercher des restaurants Ã  proximitÃ© ;
- affiche une liste de restaurants (nom, adresse, distance) issue de
  sources publiques (notamment OpenStreetMap) et/ou de la base de donnÃ©es
  de l'Ã‰diteur ;
- propose un lien d'itinÃ©raire vers Google Maps pour chaque Ã©tablissement.

**Le Service n'est ni un annuaire exhaustif, ni un service de rÃ©servation,
ni une certification des Ã©tablissements affichÃ©s.** Il ne garantit ni
l'exactitude, ni l'exhaustivitÃ©, ni la disponibilitÃ© des informations
affichÃ©es au-delÃ  de ce que montrent les sources publiques utilisÃ©es.

## 3. Absence de vÃ©rification des Ã©tablissements

L'Ã‰diteur ne vÃ©rifie, ne certifie ni ne qualifie aucune caractÃ©ristique
des Ã©tablissements affichÃ©s (nature de la cuisine, rÃ©gime alimentaire tel
que halal, casher, vÃ©gÃ©tarien, qualitÃ©, horaires, etc.), sauf lorsque ces
informations sont directement indiquÃ©es par l'Ã©tablissement lui-mÃªme de
faÃ§on traÃ§able. Il appartient Ã  l'utilisateur de vÃ©rifier toute
information directement auprÃ¨s de l'Ã©tablissement concernÃ© avant de s'y
rendre.

## 4. Offre Premium pour les restaurateurs

Les restaurateurs peuvent souscrire une offre payante ("Premium") pour
bÃ©nÃ©ficier d'une mise en avant de leur Ã©tablissement dans les rÃ©sultats du
Service, selon les conditions tarifaires en vigueur au moment de la
souscription, prÃ©cisÃ©es avant tout engagement. La fiche de base d'un
Ã©tablissement reste gratuite et ne nÃ©cessite aucune action de sa part.
L'Ã‰diteur se rÃ©serve le droit de proposer des pÃ©riodes d'essai gratuites,
dont les conditions et la durÃ©e sont annoncÃ©es dans la conversation.

## 5. DonnÃ©es personnelles

Le traitement des donnÃ©es personnelles dans le cadre du Service est dÃ©crit
dans la Politique de ConfidentialitÃ©, accessible via la commande "9"
("Mentions lÃ©gales et confidentialitÃ©") du Service, qui fait partie
intÃ©grante des prÃ©sentes CGU.

## 6. PropriÃ©tÃ© intellectuelle

La structure, les textes et le fonctionnement du Service sont la
propriÃ©tÃ© de l'Ã‰diteur, Ã  l'exception des donnÃ©es publiques tierces
(notamment OpenStreetMap) et des marques, logos et contenus appartenant
aux plateformes partenaires (Google Maps, etc.), qui restent la propriÃ©tÃ©
de leurs titulaires respectifs.

## 7. Limitation de responsabilitÃ©

Dans les limites autorisÃ©es par la loi, l'Ã‰diteur ne pourra Ãªtre tenu
responsable :
- des inexactitudes, omissions ou Ã©volutions des informations affichÃ©es
  concernant les Ã©tablissements rÃ©fÃ©rencÃ©s ;
- de l'indisponibilitÃ©, des erreurs ou des Ã©volutions des services tiers
  utilisÃ©s (WhatsApp/Meta, OpenStreetMap, Google Maps, MongoDB) ;
- de tout dommage direct ou indirect rÃ©sultant de l'utilisation du
  Service ou d'une visite effectuÃ©e dans un Ã©tablissement rÃ©fÃ©rencÃ© ;
- des interruptions du Service liÃ©es Ã  des causes techniques (panne,
  maintenance, indisponibilitÃ© d'un service tiers, etc.).

## 8. DisponibilitÃ© du Service

L'Ã‰diteur s'efforce d'assurer la disponibilitÃ© du Service mais ne garantit
pas un accÃ¨s continu ou sans erreur. Le Service peut Ãªtre suspendu,
modifiÃ© ou interrompu Ã  tout moment, sans prÃ©avis ni indemnitÃ©.

## 9. Modification des CGU

L'Ã‰diteur se rÃ©serve le droit de modifier les prÃ©sentes CGU Ã  tout moment.
La version applicable est celle accessible via la commande "9" au moment
de l'utilisation du Service.

## 10. Droit applicable et litiges

Les prÃ©sentes CGU sont soumises au droit franÃ§ais. En cas de litige, et Ã 
dÃ©faut de rÃ©solution amiable, les tribunaux franÃ§ais compÃ©tents seront
seuls saisis, sous rÃ©serve des dispositions impÃ©ratives protectrices du
consommateur.

## 11. Contact

Pour toute question relative aux prÃ©sentes CGU : [EMAIL DE CONTACT].
`;

fs.copyFileSync("CGU.md", "CGU.avant-correction.md");
fs.copyFileSync("RGPD.txt", "RGPD.avant-correction.txt");

fs.writeFileSync("CGU.md", nouveauCgu, "utf8");
fs.writeFileSync("RGPD.txt", nouveauRgpd, "utf8");

console.log("OK : CGU.md remplacÃ© par un CGU propre Ã  Salsabil Tech.");
console.log("OK : RGPD.txt corrigÃ© (plus de symbole Halal ni de vÃ©rification annoncÃ©e).");
console.log("Anciennes versions gardÃ©es dans CGU.avant-correction.md et RGPD.avant-correction.txt.");
console.log("");
console.log("A completer toi-meme avant publication : [TON NOM], [statut], [SIRET], [ADRESSE], [EMAIL DE CONTACT], [DATE].");
console.log("Fais relire l'ensemble par un professionnel du droit avant toute ouverture au public.");
