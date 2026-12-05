require('dotenv').config();
const mongoose = require('mongoose');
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

async function main() {
    await mongoose.connect(config.MONGODB_URI);
    const Restaurant = require('./models/Restaurant');

    const restaurantsSansCode = await Restaurant.find({
        $or: [{ code_verification: null }, { code_verification: { $exists: false } }]
    });

    if (restaurantsSansCode.length === 0) {
        console.log("Tous les restaurants ont deja un code de verification.");
        await mongoose.disconnect();
        return;
    }

    console.log(`Generation de ${restaurantsSansCode.length} code(s) de verification...\n`);
    console.log("=".repeat(60));
    console.log("IMPORTANT : conserve cette liste en lieu sur.");
    console.log("Transmets chaque code UNIQUEMENT au vrai gerant concerne.");
    console.log("=".repeat(60) + "\n");

    for (const restaurant of restaurantsSansCode) {
        let code;
        let unique = false;
        while (!unique) {
            code = genererCode();
            const existant = await Restaurant.findOne({ code_verification: code });
            if (!existant) unique = true;
        }
        restaurant.code_verification = code;
        await restaurant.save();
        console.log(`${restaurant.name.padEnd(35)} -> ${code}`);
    }

    console.log("\nTermine. Note bien ces codes avant de fermer ce terminal.");
    await mongoose.disconnect();
}

main().catch(err => {
    console.error('Erreur:', err.message);
    process.exit(1);
});
