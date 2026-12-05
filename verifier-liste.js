require('dotenv').config();
const mongoose = require('mongoose');
const config = require('./config');

async function main() {
    await mongoose.connect(config.MONGODB_URI);
    const Restaurant = require('./models/Restaurant');
    const tous = await Restaurant.find({}).select('name city categorie code_verification owner_whatsapp_id');
    console.log(`\nTotal restaurants en base : ${tous.length}\n`);
    tous.forEach((r, i) => {
        console.log(`${i + 1}. ${r.name} (${r.categorie}) - ${r.city || 'ville non renseignee'}`);
        console.log(`   Code: ${r.code_verification || 'AUCUN CODE'} | Lie a: ${r.owner_whatsapp_id || 'personne'}`);
    });
    await mongoose.disconnect();
}

main().catch(err => {
    console.error('Erreur:', err.message);
    process.exit(1);
});
