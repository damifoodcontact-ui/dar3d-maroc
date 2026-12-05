// ============================================================
//  importer-google-places.js
//  Importe automatiquement de vrais restaurants (toutes categories,
//  halal ou non) depuis Google Places autour d'une position donnee,
//  et les insere dans MongoDB avec is_halal_verified: false par
//  defaut (a verifier ensuite manuellement, ou via abonnement du
//  gerant).
//
//  Usage :
//    node importer-google-places.js <latitude> <longitude> [rayon_km]
//
//  Exemple :
//    node importer-google-places.js 50.4184 2.7716 20
// ============================================================

require("dotenv").config();
const mongoose = require("mongoose");
const config = require("./config");
const Restaurant = require("./models/Restaurant");

// Une requete texte par categorie -- plus fiable qu'un "includedType"
// Google qui n'existe pas toujours pour des plats specifiques
// (ex: aucun type officiel "couscous_restaurant" n'existe chez Google).
const REQUETES_PAR_CATEGORIE = {
    traditionnel: "restaurant traditionnel",
    pizza: "pizzeria",
    sushi: "restaurant sushi",
    fastfood: "fast food restauration rapide",
    snack: "snack",
    couscous: "restaurant couscous"
};

async function rechercherTexte(textQuery, latitude, longitude, rayonM) {
    const reponse = await fetch("https://places.googleapis.com/v1/places:searchText", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Goog-Api-Key": config.GOOGLE_API_KEY,
            "X-Goog-FieldMask": "places.displayName,places.formattedAddress,places.location,places.googleMapsUri,places.id"
        },
        body: JSON.stringify({
            textQuery,
            languageCode: "fr",
            maxResultCount: 20,
            locationBias: {
                circle: {
                    center: { latitude, longitude },
                    radius: rayonM
                }
            }
        })
    });

    if (!reponse.ok) {
        const texteErreur = await reponse.text();
        throw new Error(`Erreur Places API (${reponse.status}) : ${texteErreur}`);
    }

    const donnees = await reponse.json();
    return donnees.places || [];
}

function extraireVille(adresseFormatee) {
    if (!adresseFormatee) return "";
    const morceaux = adresseFormatee.split(",").map((m) => m.trim());
    // La ville est generalement l'avant-dernier morceau avant le pays,
    // ou celui qui contient un code postal suivi d'un nom.
    for (const morceau of morceaux) {
        const correspondance = morceau.match(/\d{4,5}\s+(.+)/);
        if (correspondance) return correspondance[1];
    }
    return morceaux.length >= 2 ? morceaux[morceaux.length - 2] : "";
}

async function main() {
    const [, , latArg, lonArg, rayonArg] = process.argv;

    if (!latArg || !lonArg) {
        console.error("Usage : node importer-google-places.js <latitude> <longitude> [rayon_km]");
        process.exit(1);
    }

    if (!config.GOOGLE_API_KEY) {
        console.error("❌ GOOGLE_API_KEY est manquant dans ton .env !");
        process.exit(1);
    }

    if (!process.env.MONGODB_URI) {
        console.error("❌ MONGODB_URI est manquant dans ton .env !");
        process.exit(1);
    }

    const latitude = parseFloat(latArg);
    const longitude = parseFloat(lonArg);
    const rayonKm = rayonArg ? parseFloat(rayonArg) : (config.RAYON_RECHERCHE_KM || 20);
    const rayonM = rayonKm * 1000;

    await mongoose.connect(process.env.MONGODB_URI);
    console.log(`Connecté à MongoDB. Import autour de (${latitude}, ${longitude}), rayon ${rayonKm} km.\n`);

    let totalAjoutes = 0;
    let totalIgnores = 0;

    for (const [categorie, requete] of Object.entries(REQUETES_PAR_CATEGORIE)) {
        console.log(`🔎 Recherche "${requete}" (catégorie: ${categorie})...`);

        try {
            const lieux = await rechercherTexte(requete, latitude, longitude, rayonM);
            console.log(`   ${lieux.length} résultat(s) trouvé(s) sur Google Places.`);

            for (const lieu of lieux) {
                if (!lieu.location || !lieu.displayName) continue;

                const nom = lieu.displayName.text || "Sans nom";
                const adresse = lieu.formattedAddress || "";

                // Evite les doublons : meme nom + meme adresse deja en base
                const existeDeja = await Restaurant.findOne({ name: nom, address: adresse });
                if (existeDeja) {
                    totalIgnores++;
                    continue;
                }

                await Restaurant.create({
                    name: nom,
                    address: adresse,
                    city: extraireVille(adresse),
                    categorie,
                    is_halal_verified: false, // a verifier manuellement ensuite
                    location: {
                        type: "Point",
                        coordinates: [lieu.location.longitude, lieu.location.latitude]
                    }
                });

                totalAjoutes++;
                console.log(`   ✅ Ajouté : ${nom}`);
            }
        } catch (err) {
            console.error(`   ❌ Erreur pour "${categorie}" :`, err.message);
        }

        // Petite pause entre chaque categorie pour rester raisonnable avec l'API
        await new Promise((r) => setTimeout(r, 300));
    }

    console.log(`\n=== Import terminé ===`);
    console.log(`${totalAjoutes} nouveaux restaurants ajoutés.`);
    console.log(`${totalIgnores} déjà existants, ignorés (pas de doublon).`);
    console.log(`\n⚠️  Tous les restaurants importés ont is_halal_verified: false par défaut.`);
    console.log(`   Verifie-les un par un dans MongoDB Atlas (Browse Collections) pour`);
    console.log(`   passer ce champ a true sur ceux que tu as confirmes halal.`);

    await mongoose.disconnect();
    process.exit(0);
}

main().catch((err) => {
    console.error("Erreur fatale :", err.message);
    process.exit(1);
});
