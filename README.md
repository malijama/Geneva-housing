# 🏠 Liens Logement Genève

Une application web intuitive qui centralise et organise tous les liens utiles à la recherche de logements dans le canton de Genève.

## 📋 Description

Cette application permet aux utilisateurs d'accéder facilement aux portails de logements de différentes catégories :
- **Régies Privées** : Portails immobiliers privés
- **Régies Publiques** : Logements sociaux et HBM
- **Résidences Étudiantes** : Logements dédiés aux étudiants
- **Logements Seniors** : Logements adaptés aux personnes âgées
- **Institutions IEPA** : Établissements pour personnes âgées
- **Autres Ressources** : Plateformes et services complémentaires

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (version 14 ou supérieure)
- NPM

### Installation

1. **Cloner le projet** :
```bash
git clone <repository-url>
cd geneva-housing-links
```

2. **Installer les dépendances du backend** :
```bash
cd backend
npm install
```

3. **Démarrer le serveur** :
```bash
npm start
```

Le serveur démarre sur `http://localhost:3001`

### Accès à l'application
Ouvrir votre navigateur et aller à : `http://localhost:3001`

## 🛠️ Technologies Utilisées

**Backend :**
- Node.js
- Express.js
- SQLite3
- CORS

**Frontend :**
- HTML5
- CSS3 (avec design responsive)
- JavaScript (ES6+)
- Google Fonts (Inter)

**Base de données :**
- SQLite (fichier local)

## 📊 Structure du Projet

```
geneva-housing-links/
├── backend/
│   ├── server.js          # Serveur Express
│   ├── database.js        # Configuration et initialisation de la DB
│   ├── package.json       # Dépendances backend
│   └── housing_links.db   # Base de données SQLite (créée automatiquement)
├── frontend/
│   ├── index.html         # Page principale
│   ├── styles.css         # Styles CSS
│   └── script.js          # Logique JavaScript
└── README.md
```

## 🔗 API Endpoints

- `GET /api/categories` - Récupère toutes les catégories
- `GET /api/categories/:id/links` - Récupère les liens d'une catégorie
- `GET /api/links?category=&search=` - Recherche avec filtres
- `GET /api/search?q=` - Recherche globale

## 🎨 Fonctionnalités

✅ **Navigation par catégories** : Interface intuitive avec cartes colorées
✅ **Recherche avancée** : Recherche par nom, description ou catégorie
✅ **Filtrage** : Filtres par catégorie
✅ **Design responsive** : Compatible mobile et desktop
✅ **Liens externes** : Ouverture des sites dans de nouveaux onglets
✅ **Base de données pré-remplie** : Plus de 20 liens utiles inclus

## 📱 Interface Utilisateur

L'interface est divisée en plusieurs sections :
1. **En-tête** : Titre et description de l'application
2. **Recherche** : Barre de recherche et filtres
3. **Catégories** : Grille des catégories de logements
4. **Résultats** : Affichage des liens filtrés ou recherchés

## 🔧 Développement

Pour développer ou modifier l'application :

1. Les données sont stockées dans `/backend/database.js`
2. Les styles sont dans `/frontend/styles.css`
3. La logique frontend est dans `/frontend/script.js`
4. L'API backend est dans `/backend/server.js`

## 📄 Licence

Ce projet est open source et disponible sous licence ISC.

---

**Développé pour faciliter la recherche de logement dans le canton de Genève** 🏠✨