// index.js - DamiFood VERSION VALIDEE + STRIPE - RECUPERATION COMPLETE
const express = require('express');
const app = express();
const PORT = process.env.PORT || 10000;
const BASE = 'https://salsabil-backend-1.onrender.com';
const STRIPE_LINK = 'https://buy.stripe.com/bJaeL3NL2jLboWmYG77089';

console.log('DamiFood demarre sur ' + PORT + ' - VERSION VALIDEE + STRIPE');

// Page d'accueil - Test Render
app.get('/', (req, res) => {
  res.send('DamiFood PRET - VERSION VALIDEE - Restaurants pres de vous a proximite - Commandez directement - Sans intermediaire - Reponse rapide');
});

// Dashboard PRO - 20 QR - 3 restos demo
app.get('/dashboard', (req, res) => {
  const resto = req.query.resto || 'ZEN_33';
  const code = req.query.code || 'ZEN599';
  let qrs = '';
  for (let i = 1; i <= 20; i++) {
    qrs += `<div style="border:1px solid #ddd;padding:10px;text-align:center;border-radius:10px"><b>Table ${i}</b><br><img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${BASE}/commander?resto=${resto}%26table=${i}" /><br><a href="${BASE}/qr?resto=${resto}&table=${i}">QR Table ${i}</a></div>`;
  }
  res.send(`
    <h1>DamiFood PRO - ${resto} - Code ${code}</h1>
    <p>📍 Restaurants pres de vous a proximite - Commandez directement - Sans intermediaire - Reponse rapide</p>
    <p>🎉 14j GRATUIT - Puis 29€/mois - <a href="${STRIPE_LINK}">Payer avec Stripe</a></p>
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">${qrs}</div>
    <h2>Restos Demo :</h2>
    <p>1. Zen - 179 avenue de la republique noyelles godault - Pizza - Code ZEN599 - ID ZEN_33</p>
    <p>2. Sushi Noyelles - 12 rue de la gare noyelles godault - Sushi - Code SUSHI12 - ID SUSHI_01</p>
    <p>3. Kebab Royal - 45 rue Jean Jaures lens - Kebab - Code KEBAB45 - ID KEBAB_02</p>
    <h3>3 Liens :</h3>
    <p>Dashboard : ${BASE}/dashboard?resto=${resto}&code=${code}</p>
    <p>QR Table 1 : ${BASE}/qr?resto=${resto}&table=1</p>
    <p>Stripe : ${STRIPE_LINK}</p>
  `);
});

// QR d'une table
app.get('/qr', (req, res) => {
  const resto = req.query.resto || 'ZEN_33';
  const table = req.query.table || '1';
  res.send(`<h1>QR Table ${table} - ${resto}</h1><img src="https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${BASE}/commander?resto=${resto}%26table=${table}" /><p>Scanne pour commander - Sans commission</p>`);
});

// Page commander - client qui scanne
app.get('/commander', (req, res) => {
  const resto = req.query.resto || 'ZEN_33';
  const table = req.query.table || '1';
  res.send(`<h1>Commander - ${resto} - Table ${table}</h1><p>Menu Pizza / Sushi / Kebab / Burger / Tacos</p><p>Commande directe sans commission - Reponse rapide</p>`);
});

// API Menu 19:13 - pour le bot WhatsApp
app.get('/menu', (req, res) => {
  res.json({
    menu1: "🌍 DamiFood 🌍\n\n📍 Restaurants pres de vous a proximite - Commandez directement - Sans intermediaire - Reponse rapide\n\n1️⃣ Sushi 🍣 2️⃣ Kebab 🥙 3️⃣ Pizza 🍕\n4️⃣ Burger 🍔 5️⃣ Tacos 🌮\n\n0️⃣ Je suis Gerant 👨‍🍳",
    menu2: "🍔 DamiFood PRO 🚀\n\n❌ Marre des plateformes qui prennent jusqu'a 30% ?\n\n✅ Recois tes commandes directement sur TON WhatsApp\n✅ Garde TES clients et leurs coordonnees\n✅ QR Codes illimites pour toutes tes tables\n✅ Dashboard chiffre d'affaires en temps reel\n✅ Analyse des tables les plus rentables\n✅ Commandes sur place et a emporter\n\n🎉 14 jours d'essai gratuits - Sans carte bancaire\n💰 Seulement 29€/mois - Aucune commission sur tes commandes\n\nTape :\n7️⃣ Je m'inscris en 30 secondes\n8️⃣ Demo dashboard\n9️⃣ Exemple QR",
    dashboard: BASE + "/dashboard?resto=ZEN_33&code=ZEN599",
    qr1: BASE + "/qr?resto=ZEN_33&table=1",
    stripe: STRIPE_LINK
  });
});

app.listen(PORT, () => console.log('DamiFood PRET sur ' + PORT));