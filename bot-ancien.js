// bot.js - DamiFood VERSION VALIDEE + STRIPE - WhatsApp FINAL
const { Client, LocalAuth } = require('whatsapp-web.js');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 10000;
const BASE = 'https://salsabil-backend-1.onrender.com';
const STRIPE_LINK = 'https://buy.stripe.com/bJaeL3NL2jLboWmYG77089';

const client = new Client({
  authStrategy: new LocalAuth(),
  puppeteer: { headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'] }
});

// MENU 1 - VERSION VALIDEE 19:13
const MENU1 = `🌍 DamiFood 🌍

📍 Restaurants pres de vous a proximite - Commandez directement - Sans intermediaire - Reponse rapide

1️⃣ Sushi 🍣 2️⃣ Kebab 🥙 3️⃣ Pizza 🍕
4️⃣ Burger 🍔 5️⃣ Tacos 🌮

0️⃣ Je suis Gerant 👨‍🍳`;

// MENU 2 - VERSION VALIDEE + STRIPE - SANS 15%
const MENU2 = `🍔 DamiFood PRO 🚀

❌ Marre des plateformes qui prennent jusqu'a 30% ?

✅ Recois tes commandes directement sur TON WhatsApp
✅ Garde TES clients et leurs coordonnees
✅ QR Codes illimites pour toutes tes tables
✅ Dashboard chiffre d'affaires en temps reel
✅ Analyse des tables les plus rentables
✅ Commandes sur place et a emporter

🎉 14 jours d'essai gratuits - Sans carte bancaire
💰 Seulement 29€/mois - Aucune commission sur tes commandes

📈 Plus de marge, 📱 Plus de clients, 🧾 Plus d'independance.

Tape :
7️⃣ Je m'inscris en 30 secondes
8️⃣ Demo dashboard
9️⃣ Exemple QR`;

const sessions = {};

client.on('ready', () => console.log('DamiFood PRET - VERSION VALIDEE + STRIPE - WhatsApp'));

client.on('message', async (msg) => {
  const from = msg.from;
  const t = msg.body.trim();
  const tl = t.toLowerCase();

  if (sessions[from]) {
    const s = sessions[from];
    if (s.step === 'nom') { s.nom = t; s.step = 'adresse'; await client.sendMessage(from, `✅ ${t} !\n\nEnvoie ton adresse complete (rue + ville)`); return; }
    if (s.step === 'adresse') { s.adresse = t; s.step = 'type'; await client.sendMessage(from, `✅ Adresse: ${t}\n\nTu fais quoi ? 1 Sushi 2 Kebab 3 Pizza 4 Burger 5 Tacos`); return; }
    if (s.step === 'type') {
      const types = { '1': 'Sushi', '2': 'Kebab', '3': 'Pizza', '4': 'Burger', '5': 'Tacos' };
      const type = types[t] || t;
      const code = s.nom.substring(0, 3).toUpperCase() + Math.floor(100 + Math.random() * 899);
      const id = s.nom.substring(0, 3).toUpperCase() + '_' + Math.floor(10 + Math.random() * 89);
      delete sessions[from];
      await client.sendMessage(from, `🎉 ${s.nom} en ligne ! 14j GRATUIT\n📍 ${s.adresse}\n🍕 ${type}\n🔑 Code: ${code}\n\n🎯 Dashboard:\n${BASE}/dashboard?resto=${id}&code=${code}\n\n📱 QR Table 1:\n${BASE}/qr?resto=${id}&table=1\n\n💳 Activer apres 14j - 29€/mois - Aucune commission:\n${STRIPE_LINK}\n\nTon Dashboard a 20 QR - Tables 1 a 20`);
      return;
    }
  }

  if (tl === 'bonjour' || tl === 'salut' || tl === 'menu') {
    await client.sendMessage(from, MENU1);
    await client.sendMessage(from, MENU2);
    return;
  }
  if (t === '7') { sessions[from] = { step: 'nom' }; await client.sendMessage(from, '👨‍🍳 Inscription 30 sec\n\nNom de ton resto ?'); return; }
  if (t === '8') { await client.sendMessage(from, `🎯 Demo Dashboard - Zen:\n${BASE}/dashboard?resto=ZEN_33&code=ZEN599\n\n💳 Stripe - 29€/mois - Aucune commission:\n${STRIPE_LINK}`); return; }
  if (t === '9') { await client.sendMessage(from, `📱 Exemple QR Table 1 Zen:\n${BASE}/qr?resto=ZEN_33&table=1`); return; }
});

app.get('/', (req, res) => res.send('DamiFood PRET - VERSION VALIDEE + STRIPE'));
app.listen(PORT, () => console.log('Serveur sur ' + PORT));
client.initialize();