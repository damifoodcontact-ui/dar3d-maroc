require('dotenv').config();
const mongoose = require('mongoose');
const readline = require('readline');
const config = require('./config');

function poser(rl, question) {
    return new Promise((resolve) => rl.question(question, resolve));
}

async function main() {
    await mongoose.connect(config.MONGODB_URI);
    const Restaurant = require('./models/Restaurant');

    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });

    const tous = await Restaurant.find({}).select('name city telephone_gerant');
    console.log("\nRestaurants existants :\n");
    tous.forEach((r, i) => {
        console.log(`${i + 1}. ${r.name} (${r.city || '?'}) - telephone actuel: ${r.telephone_gerant || 'aucun'}`);
    });

    const choix = await poser(rl, "\nNumero de la ligne a mettre a jour : ");
    const index = parseInt(choix.trim(), 10) - 1;

    if (isNaN(index) || index < 0 || index >= tous.length) {
        console.log("Choix invalide.");
        rl.close();
        await mongoose.disconnect();
        return;
    }

    const telephoneBrut = await poser(rl, "Nouveau numero WhatsApp du gerant (avec indicatif pays, ex: 33612345678) : ");
    const telephone_gerant = telephoneBrut.replace(/\D/g, '');

    rl.close();

    await Restaurant.updateOne({ _id: tous[index]._id }, { telephone_gerant });

    console.log(`\n✅ Numero mis a jour pour "${tous[index].name}" : ${telephone_gerant}`);
    console.log("Ce gerant sera desormais reconnu automatiquement, sans code a saisir.\n");

    await mongoose.disconnect();
}

main().catch(err => {
    console.error('Erreur:', err.message);
    process.exit(1);
});
