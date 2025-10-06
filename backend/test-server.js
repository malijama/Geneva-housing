const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'API fonctionne!', timestamp: new Date().toISOString() });
});

// Mock categories endpoint
app.get('/api/categories', (req, res) => {
  const mockCategories = [
    {id: 1, name: 'Régies Privées', description: 'Portails de logements en gestion privée', icon: '🏢'},
    {id: 2, name: 'Régies Publiques', description: 'Logements sociaux et HBM', icon: '🏛️'},
    {id: 3, name: 'Résidences Étudiantes', description: 'Logements pour étudiants', icon: '🎓'},
  ];
  res.json(mockCategories);
});

// Serve static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Serve index.html for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur test démarré sur le port ${PORT}`);
  console.log(`🌐 Ouvrir http://localhost:${PORT} dans votre navigateur`);
});