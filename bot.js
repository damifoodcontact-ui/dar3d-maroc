const { Client, LocalAuth } = require('whatsapp-web.js');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 10000;
const BASE = 'https://salsabil-backend-1.onrender.com';
const STRIPE_LINK = 'https://buy.stripe.com/bJaeL3NL2jLboWmYG77089';
const client = new Client({ authStrategy: new LocalAuth(), puppeteer: { headless: true, args: ['--no-sandbox','--disable-setuid-sandbox','--disable-gpu'] } });
const MENU1 = "🌍 DamiFood 🌍\n\n📍 Restaurants pres de vous a proximite - Commandez directement - Sans intermediaire - Reponse rapide\n\n1️⃣ Sushi 🍣 2️⃣ Kebab 🥙 3️⃣ Pizza 🍕\n4️⃣ Burger 🍔 5️⃣ Tacos 🌮\n\n0️⃣ Je suis Gerant 👨‍🍳";
const MENU2 = "🍔 DamiFood PRO 🚀\n\n❌ Marre des plateformes qui prennent jusqu'a 30% ?\n\n✅ Recois tes commandes directement sur TON WhatsApp\n✅ Garde TES clients et leurs coordonnees\n✅ QR Codes illimites pour toutes tes tables\n✅ Dashboard chiffre d'affaires en temps reel\n✅ Analyse des tables les plus rentables\n✅ Commandes sur place et a emporter\n\n🎉 14 jours d'essai gratuits - Sans carte bancaire\n💰 Seulement 29€/mois - Aucune commission sur tes commandes\n\nTape :\n7️⃣ Je m'inscris en 30 secondes\n8️⃣ Demo dashboard\n9️⃣ Exemple QR";
const sessions = {};
client.on('ready', () => console.log('DamiFood PRET - RDV 9H - VERSION GERANT'));
client.on('message', async (msg) => {
  const from = msg.from; const t = msg.body.trim(); const tl = t.toLowerCase();
  if (sessions[from]) {
    const s = sessions[from];
    if (s.step === 'nom') { s.nom = t; s.step = 'adresse'; await client.sendMessage(from, '✅ ' + t + ' !\n\nEnvoie ton adresse complete'); return; }
    if (s.step === 'adresse') { s.adresse = t; s.step = 'type'; await client.sendMessage(from, '✅ Adresse: ' + t + '\n\nTu fais quoi ? 1 Sushi 2 Kebab 3 Pizza 4 Burger 5 Tacos'); return; }
    if (s.step === 'type') {
      const types = { '1':'Sushi','2':'Kebab','3':'Pizza','4':'Burger','5':'Tacos' };
      const type = types[t] || t;
      const code = s.nom.substring(0,3).toUpperCase() + Math.floor(100+Math.random()*899);
      const id = s.nom.substring(0,3).toUpperCase() + '_' + Math.floor(10+Math.random()*89);
      delete sessions[from];
      await client.sendMessage(from, '🎉 ' + s.nom + ' en ligne ! 14j GRATUIT\n📍 ' + s.adresse + '\n🍕 ' + type + '\n🔑 Code: ' + code + '\n\n🎯 Dashboard - 20 QR:\n' + BASE + '/dashboard?resto=' + id + '&code=' + code + '\n\n📱 QR Table 1 - Client scanne sans appli:\n' + BASE + '/qr?resto=' + id + '&table=1\n\n💳 Activer apres 14j - 29€/mois - Aucune commission:\n' + STRIPE_LINK);
      return;
    }
  }
  if (tl === 'bonjour' || tl === 'salut' || tl === 'menu') { await client.sendMessage(from, MENU1); await client.sendMessage(from, MENU2); return; }
  if (t === '7') { sessions[from] = { step: 'nom' }; await client.sendMessage(from, '👨‍🍳 Inscription 30 sec - Nom de ton resto ?'); return; }
  if (t === '8') { await client.sendMessage(from, '🎯 Demo Dashboard - Zen - 20 QR:\n' + BASE + '/dashboard?resto=ZEN_33&code=ZEN599\n\n💳 Stripe - 29€/mois - Aucune commission:\n' + STRIPE_LINK); return; }
  if (t === '9') { await client.sendMessage(from, '📱 Exemple QR Client - Table 1 Zen - Sans appli:\n' + BASE + '/qr?resto=ZEN_33&table=1'); return; }
});
app.get('/', (req,res) => res.send('DamiFood PRET - RDV 9H'));
app.listen(PORT, () => console.log('Serveur sur ' + PORT));
client.initialize();
