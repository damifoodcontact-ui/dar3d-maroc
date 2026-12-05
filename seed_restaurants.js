// Script à exécuter UNE FOIS pour peupler la base avec des restaurants de test.
// Usage : node seed_restaurants.js
require("dotenv").config();
const mongoose = require("mongoose");
const Restaurant = require("./models/Restaurant");

const restaurantsDeTest = [
    {
        name: "Le Petit Maghreb",
        address: "12 Rue de la République",
        city: "Liévin",
        is_halal_verified: true,
        premium_level: 1,
        isBoostActive: true,
        boost_until: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // +30 jours
        location: {
            type: "Point",
            coordinates: [2.7716, 50.4184] // [longitude, latitude] Liévin
        }
    },
    {
        name: "Chez Amina",
        address: "45 Avenue Foch",
        city: "Lens",
        is_halal_verified: true,
        premium_level: 0,
        isBoostActive: false,
        location: {
            type: "Point",
            coordinates: [2.8305, 50.4322] // Lens
        }
    },
    {
        name: "Grill Halal Express",
        address: "8 Place Jean Jaurès",
        city: "Béthune",
        is_halal_verified: true,
        premium_level: 2,
        isBoostActive: false,
        location: {
            type: "Point",
            coordinates: [2.6389, 50.5303] // Béthune
        }
    },
    {
        name: "Le Croissant Doré",
        address: "3 Rue Nationale",
        city: "Liévin",
        is_halal_verified: false, // non vérifié, sert à tester le filtre
        premium_level: 0,
        isBoostActive: false,
        location: {
            type: "Point",
            coordinates: [2.7650, 50.4200]
        }
    }
];

async function seed() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connecté à MongoDB pour le seed...");

        // Supprime les anciens restaurants de test avant de réinsérer
        // (évite les doublons si tu relances le script plusieurs fois)
        await Restaurant.deleteMany({ name: { $in: restaurantsDeTest.map(r => r.name) } });

        const result = await Restaurant.insertMany(restaurantsDeTest);
        console.log(`✅ ${result.length} restaurants insérés avec succès.`);

        result.forEach(r => {
            console.log(`  - ${r.name} (${r.city}) — halal_verified: ${r.is_halal_verified}`);
        });

    } catch (err) {
        console.error("❌ Erreur lors du seed :", err.message);
    } finally {
        await mongoose.disconnect();
        console.log("Déconnecté de MongoDB.");
    }
}

seed();
