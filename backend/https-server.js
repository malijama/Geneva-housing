const express = require('express');
const https = require('https');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3443; // Port HTTPS standard alternatif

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
  {id: 1, name: 'ImmoStreet.ch', url: 'https://www.immostreet.ch/louer/geneve', description: 'Plateforme de location immobilière', category_id: 1, category_name: 'Régies Privées', category_icon: '🏢'},
  {id: 2, name: 'Homegate', url: 'https://www.homegate.ch/louer/appartement/canton-geneve/liste-resultats', description: 'Principal portail immobilier suisse', category_id: 1, category_name: 'Régies Privées', category_icon: '🏢'},
  {id: 3, name: 'ImmoScout24', url: 'https://www.immoscout24.ch/fr/louer/appartement/canton-geneve', description: 'Plateforme de recherche immobilière', category_id: 1, category_name: 'Régies Privées', category_icon: '🏢'},
  {id: 4, name: 'Anibis Immobilier', url: 'https://www.anibis.ch/fr/immobilier-logements--c192', description: 'Petites annonces immobilières', category_id: 1, category_name: 'Régies Privées', category_icon: '🏢'},
  {id: 5, name: 'Tutti.ch', url: 'https://www.tutti.ch/fr/immobilier/geneve', description: 'Annonces immobilières gratuites', category_id: 1, category_name: 'Régies Privées', category_icon: '🏢'},
  
  {id: 6, name: 'Régie Vuilleumier', url: 'https://www.vuilleumier.ch/', description: 'Régie immobilière genevoise', category_id: 2, category_name: 'Régies Publiques', category_icon: '🏛️'},
  {id: 7, name: 'HBM Genève', url: 'https://www.hbm.ch/', description: 'Habitations Bon Marché de Genève', category_id: 2, category_name: 'Régies Publiques', category_icon: '🏛️'},
  {id: 8, name: 'Fondation des logements étudiants', url: 'https://www.fle.ch/', description: 'Logements pour étudiants et jeunes', category_id: 2, category_name: 'Régies Publiques', category_icon: '🏛️'},
  {id: 9, name: 'CIGM - Coopérative Immobilière', url: 'https://www.cigm.ch/', description: 'Coopérative de logement', category_id: 2, category_name: 'Régies Publiques', category_icon: '🏛️'},
  
  {id: 10, name: 'UNIGE Logement', url: 'https://www.unige.ch/vie-etudiante/logement/', description: 'Service logement Université de Genève', category_id: 3, category_name: 'Résidences Étudiantes', category_icon: '🎓'},
  {id: 11, name: 'FAGE Logement', url: 'https://fage.ch/services/logement/', description: 'Fédération des Associations d\'étudiants', category_id: 3, category_name: 'Résidences Étudiantes', category_icon: '🎓'},
  {id: 12, name: 'Student Housing Genève', url: 'https://www.studenthousing.ch/fr/geneve', description: 'Résidences étudiantes privées', category_id: 3, category_name: 'Résidences Étudiantes', category_icon: '🎓'},
  
  {id: 13, name: 'Résidences Seniors Genève', url: 'https://www.residences-seniors-geneve.ch/', description: 'Logements adaptés seniors', category_id: 4, category_name: 'Logements Seniors', category_icon: '👥'},
  {id: 14, name: 'Domitys Genève', url: 'https://www.domitys.fr/residences/geneve', description: 'Résidences services seniors', category_id: 4, category_name: 'Logements Seniors', category_icon: '👥'},
  
  {id: 15, name: 'Office cantonal des personnes âgées', url: 'https://www.ge.ch/organisation/office-cantonal-personnes-agees', description: 'Service cantonal pour les seniors', category_id: 5, category_name: 'Institutions IEPA', category_icon: '🏥'},
  {id: 16, name: 'Fondation Prévoyance et Santé', url: 'https://www.fps-ge.ch/', description: 'Établissements médico-sociaux', category_id: 5, category_name: 'Institutions IEPA', category_icon: '🏥'},
  
  {id: 17, name: 'Ville de Genève - Logement', url: 'https://www.ville-geneve.ch/themes/logement/', description: 'Informations officielles sur le logement', category_id: 6, category_name: 'Autres Ressources', category_icon: '📋'},
  {id: 18, name: 'Canton de Genève - Logement', url: 'https://www.ge.ch/themes/logement', description: 'Ressources cantonales pour le logement', category_id: 6, category_name: 'Autres Ressources', category_icon: '📋'},
  {id: 19, name: 'ASLOCA Genève', url: 'https://www.asloca.ch/geneve/', description: 'Association suisse des locataires', category_id: 6, category_name: 'Autres Ressources', category_icon: '📋'}
];

// API Routes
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
      link.description.toLowerCase().includes(searchTerm) ||
      link.category_name.toLowerCase().includes(searchTerm)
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

// Configuration HTTPS
const options = {
  key: fs.readFileSync(path.join(__dirname, '../key.pem')),
  cert: fs.readFileSync(path.join(__dirname, '../cert.pem'))
};

https.createServer(options, app).listen(PORT, () => {
  console.log(`🔒 Serveur HTTPS démarré sur https://localhost:${PORT}`);
  console.log(`📱 API disponible sur https://localhost:${PORT}/api`);
  console.log(`⚠️  Safari vous demandera d'accepter le certificat auto-signé`);
});