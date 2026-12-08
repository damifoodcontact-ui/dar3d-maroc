<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex, nofollow">
  <title>Dar3D — Espace Administrateur</title>
  <style>
    * { box-sizing: border-box; font-family: 'Segoe UI', system-ui, sans-serif; }
    body { margin: 0; background: #f1f5f9; color: #0f172a; }
    header { background: #0f172a; color: #fff; padding: 16px 5%; display: flex; justify-content: space-between; align-items: center; }
    .logo span { color: #2dd4bf; }
    .container { max-width: 1150px; margin: 25px auto; padding: 0 20px; }
    .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-bottom: 25px; }
    .stat-card { background: #fff; padding: 20px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); border-left: 4px solid #0f766e; }
    .stat-val { font-size: 1.8rem; font-weight: 800; color: #0f766e; margin-top: 5px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1.4fr; gap: 24px; }
    @media(max-width: 850px) { .grid-2 { grid-template-columns: 1fr; } }
    .panel { background: #fff; padding: 22px; border-radius: 12px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); margin-bottom: 20px; }
    h2 { margin-top: 0; font-size: 1.15rem; border-bottom: 1px solid #e2e8f0; padding-bottom: 10px; }
    label { display: block; font-size: 0.85rem; font-weight: 600; margin-top: 10px; color: #475569; }
    input, select, textarea { width: 100%; padding: 10px; margin-top: 4px; border: 1px solid #cbd5e1; border-radius: 8px; }
    button { background: #0f766e; color: #fff; border: none; padding: 12px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; margin-top: 14px; }
    button.del { background: #dc2626; padding: 6px 10px; font-size: 0.8rem; margin-top: 0; }
    button.ok { background: #16a34a; padding: 6px 10px; font-size: 0.8rem; margin: 0 4px 4px 0; }
    .table-wrap { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; }
# 1. Définir ton nouveau mot de passe admin (remplace-le par celui de ton choix si tu veux)
$NEW_PASS = "Dar3D_Maroc_2026!Secure"
Set-Content -Path ".env" -Value "ADMIN_PASS=$NEW_PASS" -Encoding UTF8

# 2. Sécuriser index.js
@'
require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const stripe = process.env.STRIPE_SECRET_KEY ? require('stripe')(process.env.STRIPE_SECRET_KEY) : null;

const app = express();
const PORT = process.env.PORT || 3001;
const ADMIN_PASS = process.env.ADMIN_PASS;
const DB_PATH = path.join(__dirname, 'db.json');

app.use(express.json({ limit: '15mb' }));

app.use((req, res, next) => {
  if (req.path === '/admin.html' || req.path === '/inscrits.html') {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }
  next();
});

app.use(express.static(path.join(__dirname, 'public')));

function readDB() {
  if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify({ biens: [], leads: [], seq: 0 }, null, 2), 'utf8');
  }
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function checkAuth(req, res, next) {
  if (!ADMIN_PASS) {
    return res.status(503).json({ error: 'ADMIN_PASS non configuré sur le serveur' });
  }
  const provided = String(req.headers['x-admin-pass'] || '');
  const expected = String(ADMIN_PASS);
  const a = Buffer.from(provided);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ error: 'Mot de passe incorrect' });
  }
  next();
}

app.get('/api/biens', (req, res) => {
  const db = readDB();
  const publicBiens = (db.biens || [])
    .filter(b => b.statut === 'valide')
    .map(({ proprioSecret, justificatifImg, ...rest }) => ({
      ...rest,
      has3D: Boolean(rest.scenes3D && rest.scenes3D[0] && rest.scenes3D[0].panorama)
    }));
  res.json(publicBiens);
});

app.post('/api/proprio/biens', (req, res) => {
  const db = readDB();
  const id = 'PROP-' + Math.floor(100 + Math.random() * 900);
  const type = req.body.type === 'vente' ? 'vente' : 'location';
  const commissionPct = type === 'location' ? 15 : 3;

  const newBien = {
    id,
    titre: req.body.titre,
    type,
    ville: req.body.ville,
    prix: Number(req.body.prix),
    unite: type === 'location' ? '/ nuit' : 'FAI',
    commissionPct,
    commissionAccepteeLe: new Date().toISOString(),
    surface: req.body.surface || '100 m²',
    chambres: Number(req.body.chambres) || 2,
    description: req.body.description,
    proprioSecret: `${req.body.proprioNom} — Contact: ${req.body.proprioTel} — Adresse: ${req.body.proprioAdresse} | Vérif: ${req.body.justificatifTexte || 'Photo jointe'}`,
    photos: req.body.photos || [],
    justificatifImg: req.body.justificatifImg || '',
    statut: 'en_attente',
    createdAt: new Date().toISOString(),
    scenes3D: [{ id: 'vue1', nom: 'Vue Principale 360°', panorama: req.body.panoramaUrl || '', hotspots: [] }]
  };

  db.biens = db.biens || [];
  db.biens.unshift(newBien);
  writeDB(db);

  const { proprioSecret, justificatifImg, ...safeBien } = newBien;
  res.json({ success: true, bien: safeBien });
});

app.post('/api/leads', async (req, res) => {
  const db = readDB();
  db.seq = (db.seq || 0) + 1;
  const leadId = 'LEAD-' + db.seq;
  const montantCommission = Number(req.body.commissionSecurisee) || 10;

  const newLead = {
    id: leadId,
    bienId: req.body.bienId,
    bienTitre: req.body.bienTitre,
    type: req.body.type,
    clientNom: req.body.clientNom,
    clientTel: req.body.clientTel,
    datesOuBudget: req.body.datesOuBudget,
    montantTotal: req.body.montantTotal,
    commissionSecurisee: montantCommission,
    statut: 'En attente paiement Stripe',
    createdAt: new Date().toISOString()
  };

  db.leads = db.leads || [];
  db.leads.unshift(newLead);
  writeDB(db);

  if (stripe) {
    try {
      const origin = `${req.protocol}://${req.get('host')}`;
      const session = await stripe.checkout.sessions.create({
        payment_method_types: ['card'],
        mode: 'payment',
        metadata: { leadId },
        line_items: [{
          price_data: {
            currency: 'eur',
            product_data: {
              name: `Dar3D Maroc — Commission réservation (${req.body.bienTitre})`,
              description: `Déblocage immédiat des coordonnées du propriétaire (${req.body.datesOuBudget})`
            },
            unit_amount: Math.round(montantCommission * 100)
          },
          quantity: 1
        }],
        success_url: `${origin}/?session_id={CHECKOUT_SESSION_ID}&lead=${leadId}`,
        cancel_url: `${origin}/?canceled=1`
      });
      return res.json({ success: true, checkoutUrl: session.url });
    } catch (err) {
      console.error('Erreur Stripe:', err.message);
    }
  }
  res.json({ success: true, lead: newLead });
});

app.get('/api/unlock', async (req, res) => {
  const { session_id, lead } = req.query;
  if (!stripe || !session_id || !lead) {
    return res.status(400).json({ error: 'Paramètres manquants' });
  }
  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);
    if (session.payment_status === 'paid' && session.metadata && session.metadata.leadId === lead) {
      const db = readDB();
      const l = (db.leads || []).find(x => x.id === lead);
      if (l) {
        l.statut = 'Acompte encaissé ✅';
        writeDB(db);
        const bien = (db.biens || []).find(b => b.id === l.bienId);
        return res.json({
          unlocked: true,
          bienTitre: l.bienTitre,
          proprioSecret: bien ? bien.proprioSecret : 'Contact disponible dans votre dossier'
        });
      }
    }
    res.status(402).json({ unlocked: false });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/admin/data', checkAuth, (req, res) => {
  res.json(readDB());
});

app.post('/api/admin/biens', checkAuth, (req, res) => {
  const db = readDB();
  const id = 'MAR-' + Math.floor(100 + Math.random() * 900);
  const newBien = {
    id,
    titre: req.body.titre,
    type: req.body.type,
    ville: req.body.ville,
    prix: Number(req.body.prix),
    unite: req.body.type === 'location' ? '/ nuit' : 'FAI',
    commissionPct: Number(req.body.commissionPct),
    surface: req.body.surface || '100 m²',
    chambres: Number(req.body.chambres) || 2,
    description: req.body.description,
    proprioSecret: req.body.proprioSecret || 'Non renseigné',
    statut: 'en_attente',
    createdAt: new Date().toISOString(),
    scenes3D: [{ id: 'vue1', nom: 'Vue Principale 360°', panorama: req.body.panoramaUrl || '', hotspots: [] }]
  };
  db.biens = db.biens || [];
  db.biens.unshift(newBien);
  writeDB(db);
  const { proprioSecret, justificatifImg, ...safeBien } = newBien; res.json({ success: true, bien: safeBien });
});

app.patch('/api/admin/biens/:id/valider', checkAuth, (req, res) => {
  const db = readDB();
  const bien = (db.biens || []).find(b => b.id === req.params.id);
  if (bien) { bien.statut = 'valide'; writeDB(db); }
  res.json({ success: true });
});

app.delete('/api/admin/biens/:id', checkAuth, (req, res) => {
  const db = readDB();
  db.biens = (db.biens || []).filter(b => b.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

app.patch('/api/admin/leads/:id', checkAuth, (req, res) => {
  const db = readDB();
  const lead = (db.leads || []).find(l => l.id === req.params.id);
  if (lead) { lead.statut = req.body.statut; writeDB(db); }
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log('✅ Dar3D Sécurisé sur http://localhost:' + PORT);
});

