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

    const tous = await Restaurant.find({}).select('name city verifie_par verifie_le');
    console.log("\nRestaurants existants :\n");
    tous.forEach((r, i) => {
        const statut = r.verifie_le ? `verifie le ${new Date(r.verifie_le).toLocaleDateString('fr-FR')}` : 'pas encore verifie';
        console.log(`${i + 1}. ${r.name} (${r.city || '?'}) - ${statut}`);
    });

    const choix = await poser(rl, "\nNumero de la ligne a mettre a jour : ");
    const index = parseInt(choix.trim(), 10) - 1;

    if (isNaN(index) || index < 0 || index >= tous.length) {
        console.log("Choix invalide.");
        rl.close();
        await mongoose.disconnect();
        return;
    }

    const verifie_par = (await poser(rl, "Ton nom (verificateur) : ")).trim();

    rl.close();

    await Restaurant.updateOne(
        { _id: tous[index]._id },
        { verifie_par, verifie_le: new Date() }
    );

    console.log(`\n✅ "${tous[index].name}" marque comme verifie aujourd'hui par ${verifie_par}.\n`);

    await mongoose.disconnect();
}

main().catch(err => {
    console.error('Erreur:', err.message);
    process.exit(1);
});
