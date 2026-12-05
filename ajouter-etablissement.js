require('dotenv').config();
const mongoose = require('mongoose');
const readline = require('readline');
const crypto = require('crypto');
const config = require('./config');

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sans 0/O/1/I pour eviter la confusion

function genererCode(longueur = 6) {
    let code = "";
    const octets = crypto.randomBytes(longueur);
    for (let i = 0; i < longueur; i++) {
        code += ALPHABET[octets[i] % ALPHABET.length];
    }
    return code;
}

function poser(rl, question) {
    return new Promise((resolve) => rl.question(question, resolve));
}

async function main() {
    await mongoose.connect(config.MONGODB_URI);
    const Restaurant = require('./models/Restaurant');

    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    console.log("=".repeat(50));
    console.log("Ajout d'un nouvel etablissement Salsabil Tech");
    console.log("=".repeat(50) + "\n");

    const name = await poser(rl, "Nom de l'etablissement : ");
    const address = await poser(rl, "Adresse : ");
    const city = await poser(rl, "Ville : ");

    let categorie = "";
    while (!["restaurant", "pizza", "sushi"].includes(categorie)) {
        categorie = (await poser(rl, "Categorie (restaurant / pizza / sushi) : ")).trim().toLowerCase();
    }

    let latitude, longitude;
    while (isNaN(latitude)) {
        latitude = parseFloat(await poser(rl, "Latitude (ex: 50.4184) : "));
    }
    while (isNaN(longitude)) {
        longitude = parseFloat(await poser(rl, "Longitude (ex: 2.7716) : "));
    }

    const reponseVerifie = (await poser(rl, "Halal disponible/certifie ? (o/n) : ")).trim().toLowerCase();
    const is_halal_verified = reponseVerifie === 'o' || reponseVerifie === 'oui';

    const verifie_par = (await poser(rl, "Ton nom (verificateur, pour le badge de confiance) : ")).trim();
    const verifie_le = new Date();

    const telephoneBrut = await poser(rl, "Numero WhatsApp du gerant (avec indicatif pays, ex: 33612345678, laisser vide si inconnu) : ");
    const telephone_gerant = telephoneBrut.replace(/\D/g, '') || null;

    rl.close();

    let code;
    let unique = false;
    while (!unique) {
        code = genererCode();
        const existant = await Restaurant.findOne({ code_verification: code });
        if (!existant) unique = true;
    }

    const nouvelEtablissement = new Restaurant({
        name: name.trim(),
        address: address.trim(),
        city: city.trim(),
        categorie,
        is_halal_verified,
        verifie_par,
        verifie_le,
        telephone_gerant,
        code_verification: code,
        location: {
            type: "Point",
            coordinates: [longitude, latitude] // ordre important : [lon, lat]
        }
    });

    await nouvelEtablissement.save();

    console.log("\n" + "=".repeat(50));
    console.log("✅ Etablissement ajoute avec succes !");
    console.log("=".repeat(50));
    console.log(`Nom       : ${nouvelEtablissement.name}`);
    console.log(`Categorie : ${categorie}`);
    console.log(`ID        : ${nouvelEtablissement._id}`);
    if (telephone_gerant) {
        console.log(`Telephone : ${telephone_gerant} (verification automatique activee)`);
    } else {
        console.log(`Code      : ${code}  <-- a transmettre en personne au vrai gerant (numero non renseigne)`);
    }
    console.log("=".repeat(50) + "\n");

    await mongoose.disconnect();
}

main().catch(err => {
    console.error('Erreur:', err.message);
    process.exit(1);
});
