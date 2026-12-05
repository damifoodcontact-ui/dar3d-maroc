require('dotenv').config();
const mongoose = require('mongoose');
const config = require('./config');

async function main() {
    await mongoose.connect(config.MONGODB_URI);
    const Restaurant = require('./models/Restaurant');
    const exemple = await Restaurant.findOne({}).lean();
    console.log(JSON.stringify(exemple, null, 2));
    await mongoose.disconnect();
}

main().catch(err => {
    console.error('Erreur:', err.message);
    process.exit(1);
});
