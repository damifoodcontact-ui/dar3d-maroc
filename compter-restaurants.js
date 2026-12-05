require('dotenv').config();
const mongoose = require('mongoose');
const config = require('./config');

async function main() {
    await mongoose.connect(config.MONGODB_URI);
    const Restaurant = require('./models/Restaurant');
    const total = await Restaurant.countDocuments({});
    const parVille = await Restaurant.aggregate([
        { $group: { _id: "$city", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 15 }
    ]);
    console.log(`Total restaurants en base : ${total}`);
    console.log('Repartition par ville (top 15) :');
    console.log(JSON.stringify(parVille, null, 2));
    await mongoose.disconnect();
}

main().catch(err => {
    console.error('Erreur:', err.message);
    process.exit(1);
});
