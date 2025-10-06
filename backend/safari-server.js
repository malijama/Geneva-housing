const express = require('express');
const path = require('path');

const app = express();
const PORT = 8080; // Port alternatif plus compatible

// Configuration pour Safari
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  
  // Pour Safari, ajouter des headers de cache
  res.header('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.header('Pragma', 'no-cache');
  res.header('Expires', '0');
  
  if (req.method === 'OPTIONS') {
    res.sendStatus(200);
  } else {
    next();
  }
});

// Données de logements pour Genève
const categories = [
  {id: 1, name: 'Régies Privées', description: 'Portails de logements en gestion privée', icon: '🏢'},
  {id: 2, name: 'Régies Publiques', description: 'Logements sociaux et HBM', icon: '🏛️'},
  {id: 3, name: 'Résidences Étudiantes', description: 'Logements pour étudiants', icon: '🎓'},
  {id: 4, name: 'Logements Seniors', description: 'Logements adaptés aux personnes âgées', icon: '👥'},
  {id: 5, name: 'Institutions IEPA', description: 'Établissements pour personnes âgées', icon: '🏥'},
  {id: 6, name: 'Autres Ressources', description: 'Autres plateformes utiles', icon: '📋'}
];

const housingLinks = [
  // Régies Privées
  {id: 1, name: 'ImmoStreet.ch', url: 'https://www.immostreet.ch/louer/geneve', description: 'Plateforme de location immobilière', category_id: 1, category_name: 'Régies Privées', category_icon: '🏢'},
  {id: 2, name: 'Homegate', url: 'https://www.homegate.ch/louer/appartement/canton-geneve/liste-resultats', description: 'Principal portail immobilier suisse', category_id: 1, category_name: 'Régies Privées', category_icon: '🏢'},
  {id: 3, name: 'ImmoScout24', url: 'https://www.immoscout24.ch/fr/louer/appartement/canton-geneve', description: 'Plateforme de recherche immobilière', category_id: 1, category_name: 'Régies Privées', category_icon: '🏢'},
  {id: 4, name: 'Anibis Immobilier', url: 'https://www.anibis.ch/fr/immobilier-logements--c192', description: 'Petites annonces immobilières', category_id: 1, category_name: 'Régies Privées', category_icon: '🏢'},
  {id: 5, name: 'Tutti.ch', url: 'https://www.tutti.ch/fr/immobilier/geneve', description: 'Annonces immobilières gratuites', category_id: 1, category_name: 'Régies Privées', category_icon: '🏢'},
  
  // Régies Publiques
  {id: 6, name: 'HBM Genève', url: 'https://www.hbm.ch/', description: 'Habitations Bon Marché de Genève', category_id: 2, category_name: 'Régies Publiques', category_icon: '🏛️'},
  {id: 7, name: 'Fondation des logements étudiants', url: 'https://www.fle.ch/', description: 'Logements pour étudiants et jeunes', category_id: 2, category_name: 'Régies Publiques', category_icon: '🏛️'},
  {id: 8, name: 'CIGM - Coopérative Immobilière', url: 'https://www.cigm.ch/', description: 'Coopérative de logement', category_id: 2, category_name: 'Régies Publiques', category_icon: '🏛️'},
  
  // Résidences Étudiantes
  {id: 9, name: 'UNIGE Logement', url: 'https://www.unige.ch/vie-etudiante/logement/', description: 'Service logement Université de Genève', category_id: 3, category_name: 'Résidences Étudiantes', category_icon: '🎓'},
  {id: 10, name: 'FAGE Logement', url: 'https://fage.ch/services/logement/', description: 'Fédération des Associations d\'étudiants', category_id: 3, category_name: 'Résidences Étudiantes', category_icon: '🎓'},
  
  // Logements Seniors
  {id: 11, name: 'Pro Senectute Genève', url: 'https://www.prosenectute-ge.ch/', description: 'Services et logements pour seniors', category_id: 4, category_name: 'Logements Seniors', category_icon: '👥'},
  
  // Institutions IEPA
  {id: 12, name: 'Office cantonal des personnes âgées', url: 'https://www.ge.ch/organisation/office-cantonal-personnes-agees', description: 'Service cantonal pour les seniors', category_id: 5, category_name: 'Institutions IEPA', category_icon: '🏥'},
  
  // Autres Ressources
  {id: 13, name: 'Ville de Genève - Logement', url: 'https://www.ville-geneve.ch/themes/logement/', description: 'Informations officielles sur le logement', category_id: 6, category_name: 'Autres Ressources', category_icon: '📋'},
  {id: 14, name: 'Canton de Genève - Logement', url: 'https://www.ge.ch/themes/logement', description: 'Ressources cantonales pour le logement', category_id: 6, category_name: 'Autres Ressources', category_icon: '📋'},
  {id: 15, name: 'ASLOCA Genève', url: 'https://www.asloca.ch/geneve/', description: 'Association suisse des locataires', category_id: 6, category_name: 'Autres Ressources', category_icon: '📋'}
];

// Routes API
app.get('/api/status', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Serveur fonctionnel', 
    timestamp: new Date().toISOString(),
    categoriesCount: categories.length,
    linksCount: housingLinks.length
  });
});

app.get('/api/categories', (req, res) => {
  console.log('API call: /api/categories');
  res.json(categories);
});

app.get('/api/categories/:id/links', (req, res) => {
  const categoryId = parseInt(req.params.id);
  console.log(`API call: /api/categories/${categoryId}/links`);
  const links = housingLinks.filter(link => link.category_id === categoryId);
  res.json(links);
});

app.get('/api/links', (req, res) => {
  const { category, search } = req.query;
  console.log(`API call: /api/links?category=${category}&search=${search}`);
  let filteredLinks = housingLinks;

  if (category) {
    filteredLinks = filteredLinks.filter(link => link.category_name === category);
  }

  if (search) {
    const searchTerm = search.toLowerCase();
    filteredLinks = filteredLinks.filter(link => 
      link.name.toLowerCase().includes(searchTerm) ||
      link.description.toLowerCase().includes(searchTerm) ||
      link.category_name.toLowerCase().includes(searchTerm)
    );
  }

  res.json(filteredLinks);
});

// Servir les fichiers statiques
app.use(express.static(path.join(__dirname, '../frontend'), {
  setHeaders: (res, path) => {
    if (path.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));

// Route de fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`🚀 Serveur Safari démarré sur http://127.0.0.1:${PORT}`);
  console.log(`🌐 Ouvrir Safari et aller à : http://127.0.0.1:${PORT}`);
  console.log(`📱 API disponible sur : http://127.0.0.1:${PORT}/api`);
  console.log(`✅ Compatible avec Safari macOS`);
});