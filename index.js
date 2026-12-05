require('dotenv').config();
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const ADMIN_PASS = process.env.ADMIN_PASS || 'Dar3D2026';
const DB_PATH = path.join(__dirname, 'db.json');

app.use(express.json());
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

// Public : récupérer uniquement les biens validés (sans les contacts secrets)
app.get('/api/biens', (req, res) => {
  const db = readDB();
  const publicBiens = (db.biens || [])
    .filter(b => !b.statut || b.statut === 'valide')
    .map(({ proprioSecret, ...rest }) => rest);
  res.json(publicBiens);
});

// Public : dépôt automatique d'un bien par un propriétaire (en attente de validation)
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
    proprioSecret: `${req.body.proprioNom} — ${req.body.proprioTel} (${req.body.proprioAdresse || 'Adresse à confirmer'})`,
    statut: 'en_attente',
    createdAt: new Date().toISOString(),
    scenes3D: [
      {
        id: 'vue1',
        nom: 'Vue Principale 360°',
        panorama: req.body.panoramaUrl || 'https://pannellum.org',
        hotspots: []
      }
    ]
  };
  db.biens = db.biens || [];
  db.biens.unshift(newBien);
  writeDB(db);
  res.json({ success: true, bien: newBien });
});

// Public : enregistrer une réservation ou demande de visite
app.post('/api/leads', (req, res) => {
  const db = readDB();
  db.seq = (db.seq || 0) + 1;

  const newLead = {
    id: 'LEAD-' + db.seq,
    bienId: req.body.bienId,
    bienTitre: req.body.bienTitre,
    type: req.body.type,
    clientNom: req.body.clientNom,
    clientTel: req.body.clientTel,
    datesOuBudget: req.body.datesOuBudget,
    montantTotal: req.body.montantTotal,
    commissionSecurisee: req.body.commissionSecurisee,
    statut: 'En attente acompte',
    createdAt: new Date().toISOString()
  };

  db.leads = db.leads || [];
  db.leads.unshift(newLead);
  writeDB(db);
  res.json({ success: true, lead: newLead });
});

// Admin : récupérer toutes les données
app.get('/api/admin/data', checkAuth, (req, res) => {
  res.json(readDB());
});

// Admin : ajouter un nouveau bien directement validé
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
    statut: 'valide',
    scenes3D: [
      {
        id: 'vue1',
        nom: 'Vue Principale 360°',
        panorama: req.body.panoramaUrl || 'https://pannellum.org',
        hotspots: []
      }
    ]
  };
  db.biens = db.biens || [];
  db.biens.unshift(newBien);
  writeDB(db);
  res.json({ success: true, bien: newBien });
});

// Admin : valider un bien déposé par un propriétaire
app.patch('/api/admin/biens/:id/valider', checkAuth, (req, res) => {
  const db = readDB();
  const bien = (db.biens || []).find(b => b.id === req.params.id);
  if (bien) {
    bien.statut = 'valide';
    writeDB(db);
  }
  res.json({ success: true });
});

// Admin : supprimer un bien
app.delete('/api/admin/biens/:id', checkAuth, (req, res) => {
  const db = readDB();
  db.biens = (db.biens || []).filter(b => b.id !== req.params.id);
  writeDB(db);
  res.json({ success: true });
});

// Admin : changer le statut d'un lead
app.patch('/api/admin/leads/:id', checkAuth, (req, res) => {
  const db = readDB();
  const lead = (db.leads || []).find(l => l.id === req.params.id);
  if (lead) {
    lead.statut = req.body.statut;
    writeDB(db);
  }
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log('✅ Plateforme Dar3D + Admin automatisée démarrée sur http://localhost:' + PORT);
});
