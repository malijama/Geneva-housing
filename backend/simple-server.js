const express = require('express');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Mock data
const categories = [
  {id: 1, name: 'Régies Privées', description: 'Portails de logements en gestion privée', icon: '🏢'},
  {id: 2, name: 'Régies Publiques', description: 'Logements sociaux et HBM', icon: '🏛️'},
  {id: 3, name: 'Résidences Étudiantes', description: 'Logements pour étudiants', icon: '🎓'},
  {id: 4, name: 'Logements Seniors', description: 'Logements adaptés aux personnes âgées', icon: '👥'},
  {id: 5, name: 'Institutions IEPA', description: 'Établissements pour personnes âgées', icon: '🏥'},
  {id: 6, name: 'Autres Ressources', description: 'Autres plateformes utiles', icon: '📋'}
];

const housingLinks = [
  {id: 1, name: 'Homegate', url: 'https://www.homegate.ch', description: 'Principal portail immobilier suisse', category_id: 1, category_name: 'Régies Privées', category_icon: '🏢'},
  {id: 2, name: 'ImmoScout24', url: 'https://www.immoscout24.ch', description: 'Plateforme de recherche immobilière', category_id: 1, category_name: 'Régies Privées', category_icon: '🏢'},
  {id: 3, name: 'HBM Genève', url: 'https://www.hbm.ch', description: 'Habitations Bon Marché de Genève', category_id: 2, category_name: 'Régies Publiques', category_icon: '🏛️'},
  {id: 4, name: 'UNIGE Logement', url: 'https://www.unige.ch/vie-etudiante/logement/', description: 'Service logement Université de Genève', category_id: 3, category_name: 'Résidences Étudiantes', category_icon: '🎓'},
];

// API Routes
app.get('/api/test', (req, res) => {
  res.json({ message: 'API fonctionne!', timestamp: new Date() });
});

app.get('/api/categories', (req, res) => {
  res.json(categories);
});

app.get('/api/categories/:id/links', (req, res) => {
  const categoryId = parseInt(req.params.id);
  const links = housingLinks.filter(link => link.category_id === categoryId);
  res.json(links);
});

app.get('/api/links', (req, res) => {
  const { category, search } = req.query;
  let filteredLinks = housingLinks;

  if (category) {
    filteredLinks = filteredLinks.filter(link => link.category_name === category);
  }

  if (search) {
    const searchTerm = search.toLowerCase();
    filteredLinks = filteredLinks.filter(link => 
      link.name.toLowerCase().includes(searchTerm) ||
      link.description.toLowerCase().includes(searchTerm)
    );
  }

  res.json(filteredLinks);
});

// Serve static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Fallback route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📱 API disponible sur http://localhost:${PORT}/api`);
});