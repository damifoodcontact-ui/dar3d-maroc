const fs = require("fs");
const { execSync } = require("child_process");

const fichier = "index.js";
const sauvegarde = "index.avant-essai-premium.js";
const original = fs.readFileSync(fichier, "utf8");
const eol = original.includes("\r\n") ? "\r\n" : "\n";
let lignes = original.split(/\r?\n/);

if (original.includes("ESSAI_PREMIUM_DEBUT")) {
  console.log("L'essai premium est déjà en place : rien n'a été modifié.");
  process.exit(0);
}

function trouverBloc(lignes, motifsAttendu) {
  for (let i = 0; i <= lignes.length - motifsAttendu.length; i++) {
    let ok = true;
    for (let j = 0; j < motifsAttendu.length; j++) {
      if (lignes[i + j].trim() !== motifsAttendu[j]) { ok = false; break; }
    }
    if (ok) return i;
  }
  return -1;
}

// --- Bloc 1 : estSponsorActif ---
const motif1 = [
  'const estSponsorActif = (restaurant) =>',
  'restaurant.source !== "openstreetmap" &&',
  'restaurant.isBoostActive === true &&',
  '(!restaurant.boost_until || new Date(restaurant.boost_until).getTime() > maintenant);'
];
const i1 = trouverBloc(lignes, motif1);
if (i1 < 0) {
  console.log("Bloc 'estSponsorActif' introuvable : rien n'a été modifié.");
  process.exit(1);
}
const indent = lignes[i1].match(/^\s*/)[0]; // indentation réelle du fichier

const remplacement1 = [
  indent + "// Essai national gratuit : du 01/10/2026 au 31/10/2026 inclus,",
  indent + "// TOUS les restaurants sont affichés avec le statut Premium complet.",
  indent + "// Passé cette date, seuls les vrais abonnés (isBoostActive) le sont.",
  indent + 'const ESSAI_PREMIUM_DEBUT = new Date("2026-10-01T00:00:00+02:00").getTime();',
  indent + 'const ESSAI_PREMIUM_FIN = new Date("2026-11-01T00:00:00+01:00").getTime();',
  indent + "const essaiPremiumActif = maintenant >= ESSAI_PREMIUM_DEBUT && maintenant < ESSAI_PREMIUM_FIN;",
  "",
  indent + "const estSponsorActif = (restaurant) =>",
  indent + '    restaurant.source !== "openstreetmap" &&',
  indent + "    (",
  indent + "        essaiPremiumActif ||",
  indent + "        (",
  indent + "            restaurant.isBoostActive === true &&",
  indent + "            (!restaurant.boost_until || new Date(restaurant.boost_until).getTime() > maintenant)",
  indent + "        )",
  indent + "    );"
];

lignes.splice(i1, motif1.length, ...remplacement1);

// --- Bloc 2 : slice des sponsors ---
const motif2 = [
  "const sponsors = fusionnes",
  ".filter(estSponsorActif)",
  ".sort((a, b) => a.distanceMeters - b.distanceMeters)",
  ".slice(0, 2);"
];
const i2 = trouverBloc(lignes, motif2);

fs.copyFileSync(fichier, sauvegarde);

if (i2 < 0) {
  fs.writeFileSync(fichier, lignes.join(eol), "utf8");
  console.log("Bloc 'slice sponsors' introuvable après le 1er remplacement.");
  console.log("Le 1er remplacement (essai premium) a quand même été appliqué et sauvegardé.");
  console.log('Envoie le résultat de : Select-String -Path index.js -Pattern "const sponsors" -Context 0,4');
  process.exit(1);
}

const indent2 = lignes[i2].match(/^\s*/)[0];
const indentPoint = lignes[i2 + 1].match(/^\s*/)[0];
const remplacement2 = [
  indent2 + "const sponsors = fusionnes",
  indentPoint + ".filter(estSponsorActif)",
  indentPoint + ".sort((a, b) => a.distanceMeters - b.distanceMeters)",
  indentPoint + ".slice(0, essaiPremiumActif ? limite : 2);"
];
lignes.splice(i2, motif2.length, ...remplacement2);

fs.writeFileSync(fichier, lignes.join(eol), "utf8");

try {
  execSync("node --check " + fichier, { stdio: "pipe" });
  console.log("OK : essai premium national ajouté, syntaxe valide.");
  console.log("Actif automatiquement du 01/10/2026 au 31/10/2026 inclus, sans rien faire de plus.");
  console.log("Relance : node index.js");
} catch (e) {
  fs.copyFileSync(sauvegarde, fichier);
  console.log("Erreur de syntaxe : version précédente restaurée.");
  console.log(String(e.stderr || e.message).split("\n").slice(0, 8).join("\n"));
}