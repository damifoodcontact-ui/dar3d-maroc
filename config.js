// ============================================================
//  config.js
//  Centralise TOUS les reglages modifiables du bot.
//  Modifie simplement le fichier .env -- pas besoin de toucher
//  au code dans les autres fichiers.
// ============================================================

require('dotenv').config();

function nombreEnv(nomVariable, valeurParDefaut) {
    const valeur = process.env[nomVariable];
    if (valeur === undefined || valeur === "") return valeurParDefaut;
    const nombre = Number(valeur);
    return Number.isNaN(nombre) ? valeurParDefaut : nombre;
}

module.exports = {
    // ------------------------------------------------------
    // Serveur
    // ------------------------------------------------------
    PORT: nombreEnv("PORT", 5001),

    // ------------------------------------------------------
    // Cles API / connexions
    // ------------------------------------------------------
    GOOGLE_API_KEY: process.env.GOOGLE_API_KEY || "",
    MONGODB_URI: process.env.MONGODB_URI || "",

    // ------------------------------------------------------
    // Recherche (Restaurants / Bornes / Mosquees)
    // ------------------------------------------------------
    RAYON_RECHERCHE_KM: nombreEnv("RAYON_RECHERCHE_KM", 20),
    NB_RESULTATS_MAX: nombreEnv("NB_RESULTATS_MAX", 9),

    // Methode de calcul des horaires de priere (voir doc Aladhan API) :
    // 2 = ISNA, 3 = Muslim World League (par defaut), 4 = Umm al-Qura, 5 = Egyptienne
    METHODE_HORAIRES_PRIERE: nombreEnv("METHODE_HORAIRES_PRIERE", 3),

    // ------------------------------------------------------
    // Langue par defaut si l'indicatif telephonique est inconnu
    // (FR / EN / AR / ES)
    // ------------------------------------------------------
    LANGUE_PAR_DEFAUT: (process.env.LANGUE_PAR_DEFAUT || "EN").toUpperCase(),

    // ------------------------------------------------------
    // Affiliation Voyage -- remplace ces valeurs par tes vrais liens/ID
    // ------------------------------------------------------
    BOOKING_AFFILIATE_ID: process.env.BOOKING_AFFILIATE_ID || "VOTRE_AID_BOOKING",
    EXPEDIA_AFFILIATE_URL: process.env.EXPEDIA_AFFILIATE_URL || "https://www.expedia.com/affiliates/VOTRE_ID",
    UBER_REFERRAL_URL: process.env.UBER_REFERRAL_URL || "https://m.uber.com/ul/",
    BOLT_REFERRAL_URL: process.env.BOLT_REFERRAL_URL || "https://bolt.eu/en/invite/VOTRE_CODE",

    // ------------------------------------------------------
    // Fichiers juridiques (option 5 du menu)
    // ------------------------------------------------------
    CHEMIN_CGU: process.env.CHEMIN_CGU || "CGU.md",
    CHEMIN_RGPD: process.env.CHEMIN_RGPD || "RGPD.txt",

    // ------------------------------------------------------
    // Stripe -- abonnement Restaurant Premium (15EUR/mois, essai 1 mois)
    // ------------------------------------------------------
    STRIPE_SECRET_KEY: process.env.STRIPE_SECRET_KEY || "",
    STRIPE_PUBLISHABLE_KEY: process.env.STRIPE_PUBLISHABLE_KEY || "",
    STRIPE_PRICE_ID: process.env.STRIPE_PRICE_ID || "",
    STRIPE_WEBHOOK_SECRET: process.env.STRIPE_WEBHOOK_SECRET || "",
    APP_BASE_URL: process.env.APP_BASE_URL || "http://localhost:5000"
};
