require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');
const stripe = process.env.STRIPE_SECRET_KEY ? require('stripe')(process.env.STRIPE_SECRET_KEY) : null;

const app = express();
const PORT = process.env.PORT || 3001;
const ADMIN_PASS = process.env.ADMIN_PASS || 'Damifood18022005';
const DB_PATH = path.join(__dirname, 'db.json');

app.use(express.json({ limit: '15mb' }));
app.use(express.static(path.join(__dirname, 'public')));

function readDB() {
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf8'));
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}

function checkAuth(req, res, next) {
  if (req.headers['x-admin-pass'] !== ADMIN_PASS) {
    return res.status(401).json({ error: 'Mot de passe incorrect' });
  }
  next();
}

// Public : récupérer tous les biens publiés (contacts secrets masqués)
app.get('/api/biens', (req, res) => {
  const db = readDB();
  const publicBiens = (db.biens || [])
    .filter(b => !b.statut || b.statut === 'valide')
    .map(({ proprioSecret, justificatifImg, ...rest }) => rest);
  res.json(publicBiens);
});

// Public : dépôt 100% automatisé par le propriétaire (publication immédiate, contact masqué)
app.post('/api/proprio/biens', (req, res) => {
  const db = readDB();
  const id = 'PROP-' + Math.floor(100 + Math.random() * 900);
  const type = req.body.type === 'vente' ? 'vente' : 'location';
  const newBien = {
    id,
    titre: req.body.titre,
    type,
    ville: req.body.ville,
    prix: Number(req.body.prix),
    unite: type === 'location' ? '/ nuit' : 'FAI',
    commissionPct: type === 'location' ? 15 : 3,
    surface: req.body.surface || '100 m²',
    chambres: Number(req.body.chambres) || 2,
    description: req.body.description,
    proprioSecret: `${req.body.proprioNom} — Contact: ${req.body.proprioTel} — Adresse: ${req.body.proprioAdresse} | Vérif: ${req.body.justificatifTexte || 'Photo jointe'}`, photos: req.body.photos || [], justificatifImg: req.body.justificatifImg || '',
    statut: 'en_attente',
    createdAt: new Date().toISOString(),
    scenes3D: [
      {
        id: 'vue1',
        nom: 'Vue Principale 360°',
        panorama: req.body.panoramaUrl || '',
        hotspots: []
      }
    ]
  };
  db.biens = db.biens || [];
  db.biens.unshift(newBien);
  writeDB(db);
  const { proprioSecret, justificatifImg, ...safeBien } = newBien; res.json({ success: true, bien: safeBien });
});

// Public : création de réservation + session de paiement Stripe automatique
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

// Public : vérification automatique du paiement Stripe et déblocage du contact propriétaire
app.get('/api/unlock', async (req, res) => {
  const { session_id, lead } = req.query;
  if (!stripe || !session_id || !lead) {
    return res.status(400).json({ error: 'Paramètres manquants' });
  }
  try {
    const session = await stripe.checkout.sessions.retrieve(session_id);
    if (session.payment_status === 'paid') {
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

// Admin : récupérer toutes les données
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
  console.log('✅ Dar3D 100% Automatisé (Stripe + Déblocage Auto) sur http://localhost:' + PORT);
});



