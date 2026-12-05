require('dotenv').config();
const mongoose = require('mongoose');
const config = require('./config');

async function main() {
    await mongoose.connect(config.MONGODB_URI);
    const db = mongoose.connection.db;

    console.log('Base de donnees connectee :', db.databaseName);
    console.log('\n--- Liste de toutes les collections ---');
    const collections = await db.listCollections().toArray();
    for (const c of collections) {
        console.log('-', c.name);
    }

    console.log('\n--- Recherche de "Zen" dans CHAQUE collection ---');
    for (const c of collections) {
        try {
            const resultats = await db.collection(c.name).find({
                name: { $regex: 'zen', $options: 'i' }
            }).limit(3).toArray();

            if (resultats.length > 0) {
                console.log(`\n✅ Trouve dans la collection "${c.name}" :`);
                resultats.forEach(r => console.log('  ', JSON.stringify({ _id: r._id, name: r.name })));
            }
        } catch (e) {
            // certaines collections n'ont pas de champ "name", on ignore
        }
    }

    console.log('\n--- Combien de documents dans la collection "restaurants" (utilisee par notre bot) ---');
    const Restaurant = require('./models/Restaurant');
    const total = await Restaurant.countDocuments({});
    console.log('Total :', total);
    const echantillon = await Restaurant.find({}).limit(5).select('name city categorie');
    console.log('Echantillon :', JSON.stringify(echantillon, null, 2));

    await mongoose.disconnect();
}

main().catch(err => {
    console.error('Erreur:', err.message);
    process.exit(1);
});
