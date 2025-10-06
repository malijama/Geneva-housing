# 🔒 Instructions HTTPS - Liens Logement Genève

## 🚀 Démarrage avec HTTPS (compatible Safari)

### 1. Démarrer le serveur HTTPS
```bash
cd /Users/moali/geneva-housing-links
./start-https.sh
```

Ou manuellement :
```bash
cd /Users/moali/geneva-housing-links/backend
node https-server.js
```

### 2. Ouvrir Safari
1. Aller à : **https://localhost:3443**
2. ⚠️ Safari affichera un avertissement de sécurité
3. Cliquer sur **"Afficher les détails"**
4. Cliquer sur **"Visiter ce site web"**
5. Confirmer en cliquant sur **"Visiter ce site web"** à nouveau

## 🛡️ Accepter le certificat SSL

Safari vous demandera d'accepter le certificat auto-signé :

1. **Première visite** : Avertissement de sécurité
2. **Action** : Cliquer sur "Afficher les détails" puis "Visiter ce site web"
3. **Confirmation** : Accepter le certificat pour ce site

## 🎯 URLs disponibles

- **Application** : https://localhost:3443
- **API Catégories** : https://localhost:3443/api/categories
- **API Liens** : https://localhost:3443/api/links

## ✅ Fonctionnalités complètes

✅ **Plus de 19 liens réels** pour Genève  
✅ **6 catégories organisées** (Privé, Public, Étudiant, Senior, IEPA, Autres)  
✅ **Recherche avancée** par nom, description, catégorie  
✅ **Interface responsive** compatible mobile  
✅ **HTTPS sécurisé** compatible Safari  

## 🔍 Catégories avec liens réels

**🏢 Régies Privées** (5 liens)
- ImmoStreet.ch, Homegate, ImmoScout24, Anibis, Tutti

**🏛️ Régies Publiques** (4 liens)
- Régie Vuilleumier, HBM Genève, FLE, CIGM

**🎓 Résidences Étudiantes** (3 liens)
- UNIGE Logement, FAGE, Student Housing

**👥 Logements Seniors** (2 liens)
- Résidences Seniors Genève, Domitys

**🏥 Institutions IEPA** (2 liens)
- Office cantonal personnes âgées, Fondation Prévoyance

**📋 Autres Ressources** (3 liens)
- Ville de Genève, Canton de Genève, ASLOCA

## 🔧 En cas de problème

- **Certificat refusé** : Aller dans Préférences Safari > Confidentialité > Gérer les données de sites web > Supprimer geneva-housing-links
- **Page ne charge pas** : Vérifier que le serveur est démarré (voir étape 1)
- **Alternative** : Utiliser Chrome ou Firefox sur la même URL

---
*Application sécurisée HTTPS pour centraliser la recherche de logements à Genève* 🏠🔒