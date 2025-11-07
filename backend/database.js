const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, 'housing_links.db'));

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT,
    icon TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS housing_organizations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    address TEXT,
    postal_code TEXT,
    city TEXT,
    phone_general TEXT,
    phone_specialized TEXT,
    email_general TEXT,
    email_specialized TEXT,
    website TEXT,
    opening_hours TEXT,
    contact_person TEXT,
    mission TEXT,
    access_criteria TEXT,
    procedures TEXT,
    transport_access TEXT,
    rates TEXT,
    category_id INTEGER,
    is_emergency BOOLEAN DEFAULT 0,
    is_active BOOLEAN DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories (id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS housing_links (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    url TEXT NOT NULL,
    description TEXT,
    category_id INTEGER,
    is_active BOOLEAN DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories (id)
  )`);

  const categories = [
    {name: 'Organismes Publics', description: 'Services publics et fondations de logement', icon: '🏛️'},
    {name: 'Hébergement d\'Urgence', description: 'Solutions d\'urgence pour sans-abri', icon: '🆘'},
    {name: 'Logements Thérapeutiques', description: 'Logements avec accompagnement médico-social', icon: '🏥'},
    {name: 'Résidences Étudiantes', description: 'Logements pour étudiants', icon: '🎓'},
    {name: 'Logements Seniors', description: 'Logements adaptés aux personnes âgées', icon: '👴'},
    {name: 'Régies Immobilières', description: 'Régies privées et gérances immobilières', icon: '🏢'},
    {name: 'Contacts d\'Urgence', description: 'Numéros d\'urgence prioritaires', icon: '📞'},
    {name: 'Autres Ressources', description: 'Autres plateformes et services utiles', icon: '📋'}
  ];

  const stmt = db.prepare("INSERT INTO categories (name, description, icon) VALUES (?, ?, ?)");
  categories.forEach(category => {
    stmt.run(category.name, category.description, category.icon);
  });
  stmt.finalize();

  const housingOrganizations = [
    // Organismes Publics
    {
      name: 'FIDP/SFIDP - Fondations Immobilières de Droit Public',
      address: 'Rue du Grand-Pré 23',
      postal_code: '1202',
      city: 'Genève',
      phone_general: '022 807 09 99',
      phone_specialized: '022 328 12 24 (administration)',
      email_general: 'info@fidp.ch',
      website: 'https://www.fidp.ch',
      opening_hours: 'Lun-Ven 8h30-12h, 13h30-17h',
      mission: 'Gestion de logements sociaux et abordables à Genève',
      access_criteria: 'Revenus modestes, critères sociaux',
      procedures: 'Inscription en ligne, liste d\'attente',
      category: 'Organismes Publics'
    },
    {
      name: 'OCLPF - Office Cantonal du Logement',
      address: 'Rue David-Dufour 5',
      postal_code: '1205',
      city: 'Genève',
      phone_general: '022 546 65 00',
      email_general: 'oclpf@etat.ge.ch',
      website: 'https://www.ge.ch/organisation/office-cantonal-du-logement-planification-fonciere-oclpf',
      opening_hours: 'Lun-Ven 8h-12h, 14h-17h',
      mission: 'Politique cantonale du logement et planification foncière',
      category: 'Organismes Publics'
    },
    {
      name: 'GIM - Gérance Immobilière Municipale',
      address: 'Rue du Stand 25',
      postal_code: '1204',
      city: 'Genève',
      phone_general: '022 418 34 05',
      email_general: 'gim@ville-ge.ch',
      website: 'https://www.geneve.ch/gerance-immobiliere-municipale',
      opening_hours: 'Lun-Ven 8h30-12h, 13h30-17h',
      mission: 'Gestion du parc immobilier de la Ville de Genève',
      category: 'Organismes Publics'
    },
    
    // Hébergement d'Urgence
    {
      name: 'CausE - Collectif d\'Associations pour l\'Urgence Sociale',
      address: 'Rue de la Servette 6',
      postal_code: '1201',
      city: 'Genève',
      phone_general: '0800 22 22 10',
      email_general: 'info@lecause.ch',
      website: 'https://lecause.ch',
      opening_hours: 'Urgence 24h/24, Bureau Lun-Ven 10h30-20h',
      mission: 'Hébergement d\'urgence et accompagnement social',
      access_criteria: 'Situation d\'urgence, sans-abri',
      procedures: 'Appel téléphonique gratuit',
      is_emergency: true,
      category: 'Hébergement d\'Urgence'
    },
    {
      name: 'Le Passage - Armée du Salut',
      address: 'Rue de l\'Industrie 6',
      postal_code: '1201',
      city: 'Genève',
      phone_general: '022 338 23 90',
      email_general: 'lepassage@armeedusalut.ch',
      website: 'https://armeedusalut.ch/offre/le-passage-hebergement-durgence/',
      opening_hours: 'Accueil 24h/24',
      mission: 'Hébergement d\'urgence pour hommes',
      access_criteria: 'Hommes majeurs en situation d\'urgence',
      procedures: 'Présentation directe ou orientation sociale',
      category: 'Hébergement d\'Urgence'
    },
    {
      name: 'Bel\'Espérance - Armée du Salut',
      address: 'Rue des Gares 18',
      postal_code: '1201',
      city: 'Genève',
      phone_general: '022 731 23 85',
      email_general: 'belesperance@armeedusalut.ch',
      website: 'https://armeedusalut.ch/offre/bel-esperance/',
      opening_hours: 'Accueil 24h/24',
      mission: 'Foyer pour femmes en difficulté',
      access_criteria: 'Femmes majeures en situation de précarité',
      procedures: 'Sur rendez-vous ou orientation',
      category: 'Hébergement d\'Urgence'
    },
    
    // Association La Carte Blanche (Hébergement temporaire)
    {
      name: 'Association La Carte Blanche',
      address: 'Rue Moïse-Marcinhes 4',
      postal_code: '1217',
      city: 'Meyrin',
      phone_general: '022 734 31 30',
      email_general: 'info@lacarteblanche.ch',
      website: 'https://lacarteblanche.ch',
      opening_hours: 'Bureau : Lundi-Vendredi 8h30-17h00 | Restaurant : Lundi-Vendredi 07h00-15h00 | Brocante : Mardi-Samedi 10h00-17h00',
      mission: 'Hébergement temporaire pour personnes en réinsertion ou isolées majeures capables d\'autonomie',
      access_criteria: 'Autonomie minimale, projet d\'insertion sociale/professionnelle, addiction contrôlée si suivie',
      procedures: 'Via site web : https://lacarteblanche.ch/hebergement',
      rates: 'CHF 70.-/jour',
      category: 'Hébergement d\'Urgence'
    },
    {
      name: 'Le CausE - Collectif d\'associations pour l\'urgence sociale',
      address: 'Rue Jean-Violette 15',
      postal_code: '1205',
      city: 'Genève',
      phone_general: '076 562 34 67',
      email_general: 'collectif@lecause.ch; relais@lecause.ch',
      website: 'https://lecause.ch',
      opening_hours: 'La Cour : 24h/24, 7j/7 | LRH : Accueil 16h/24h (18h-10h)',
      mission: 'Hébergement relais et stabilisation, hébergement d\'urgence',
      access_criteria: 'Bénéficiaires de l\'Hospice général sans enfants à charge, en habitat précaire',
      procedures: 'Email pour demande : relais@lecause.ch (par travailleurs sociaux HG) | Hotline urgence : 0800 22 22 10',
      rates: 'CHF 90.-/jour',
      is_emergency: true,
      category: 'Hébergement d\'Urgence'
    },
    {
      name: 'La Virgule - Association pour les sans abri',
      address: 'Route du Grand-Lancy 96',
      postal_code: '1212',
      city: 'Grand-Lancy',
      phone_general: '079 407 44 11; 022 793 27 88; 078 930 33 64',
      email_general: 'contact@lavirgule.ch',
      website: 'https://lavirgule.ch',
      opening_hours: 'Roulottes : Lu-Sa 17-19h (accueil direct), Dimanche ouvert toute la journée | Foyer : Lu-Ve 9h-17h',
      mission: 'Hébergement d\'urgence et réinsertion pour hommes adultes et autonomes (urgence); Hommes et femmes avec/sans enfants (réinsertion)',
      access_criteria: 'Bénéficiaires HG, sans problèmes psychiatriques lourds, addictions tolérées si suivies',
      procedures: 'Tél 079 407 44 11 (Lu-Ve 9h-17h) ou formulaire en ligne',
      rates: 'CHF 1\'100.-/mois (foyer); Gratuit (roulottes urgence)',
      is_emergency: true,
      category: 'Hébergement d\'Urgence'
    },
    {
      name: 'Emmaüs Genève - La communauté des chiffonniers (Hommes)',
      address: 'Route de Drize 5, CP 1369',
      postal_code: '1227',
      city: 'Carouge',
      phone_general: '022 301 57 57; 022 342 39 59',
      email_general: 'ramassage@emmaus-ge.ch; info@emmaus-ge.ch',
      website: 'https://emmaus-ge.ch',
      opening_hours: 'Administration : Lu-Ve 8h00-16h30 | Magasin : Lu 13h-16h30, Ma-Sa 10h-16h30',
      mission: 'Foyer communautaire pour hommes sans domicile fixe ou en grande précarité, avec ou sans statut légal',
      access_criteria: 'Ne pas avoir de troubles psychiatriques graves, disponibilité pour participer aux activités du foyer',
      procedures: 'Tél 022 301 57 57, se présenter sur place ou orientation par partenaire social',
      rates: 'Gratuit (hébergement et repas offerts)',
      category: 'Hébergement d\'Urgence'
    },
    {
      name: 'La Halte - Emmaüs Genève (Femmes)',
      address: 'Route de Drize 5',
      postal_code: '1227',
      city: 'Carouge',
      phone_general: '022 301 57 57',
      email_general: 'info@emmaus-ge.ch',
      website: 'https://emmaus-ge.ch',
      opening_hours: 'Accueil : Lu-Ve 8h30-11h30',
      mission: 'Foyer communautaire pour femmes en situation de précarité avec ou sans statut légal',
      access_criteria: 'Capacité à vivre en communauté, évaluation lors d\'un entretien d\'entrée',
      procedures: 'Entretien d\'évaluation à l\'entrée pour capacité à vivre en communauté',
      rates: 'Gratuit (hébergement et repas offerts)',
      category: 'Hébergement d\'Urgence'
    },
    
    // Logements Thérapeutiques
    {
      name: 'EPI - Établissements Publics pour l\'Intégration',
      address: 'Route de Chêne 48',
      postal_code: '1208',
      city: 'Genève',
      phone_general: '022 949 07 00',
      email_general: 'info@epi.ge.ch',
      website: 'https://www.epi.ge.ch',
      opening_hours: 'Lun-Ven 8h-17h',
      mission: 'Logements et insertion professionnelle',
      access_criteria: 'Personnes en réinsertion sociale et professionnelle',
      procedures: 'Orientation par services sociaux',
      category: 'Logements Thérapeutiques'
    },
    {
      name: 'Fondation Foyer-Handicap',
      address: 'Chemin Galiffe 2',
      postal_code: '1224',
      city: 'Chêne-Bougeries',
      phone_general: '022 309 11 50',
      email_general: 'contact@foyer-handicap.ch',
      website: 'https://foyer-handicap.ch',
      opening_hours: 'Lun-Ven 8h-17h',
      mission: 'Logements adaptés pour personnes en situation de handicap',
      access_criteria: 'Personnes avec handicap physique ou mental',
      procedures: 'Demande via assistants sociaux',
      category: 'Logements Thérapeutiques'
    },
    
    // Résidences Étudiantes
    {
      name: 'UNIGE-BLRU - Bureau des Logements et Restaurants Universitaires',
      address: 'Rue de Candolle 2',
      postal_code: '1205',
      city: 'Genève',
      phone_general: '022 379 77 20',
      email_general: 'logements@unige.ch',
      website: 'https://www.unige.ch/batiment/campus-durable/logements/',
      opening_hours: 'Lun-Ven 9h-12h, 14h-17h',
      mission: 'Logements étudiants UNIGE',
      access_criteria: 'Étudiants UNIGE inscrits',
      procedures: 'Inscription en ligne via portail étudiant',
      category: 'Résidences Étudiantes'
    },
    {
      name: 'Cité Universitaire de Genève',
      address: 'Avenue de Miremont 46',
      postal_code: '1206',
      city: 'Genève',
      phone_general: '022 839 22 22',
      email_general: 'cite-uni@unige.ch',
      website: 'https://www.cite-uni-geneve.ch',
      opening_hours: 'Lun-Ven 8h-12h, 14h-18h',
      mission: 'Résidence universitaire internationale',
      access_criteria: 'Étudiants et chercheurs',
      procedures: 'Candidature en ligne',
      category: 'Résidences Étudiantes'
    },
    {
      name: 'Geloge - Fondation HES-SO Genève',
      address: 'Rue de la Prairie 4',
      postal_code: '1202',
      city: 'Genève',
      phone_general: '022 388 65 00',
      email_general: 'info@geloge.ch',
      website: 'https://www.geloge.ch',
      opening_hours: 'Lun-Ven 8h30-12h, 13h30-17h',
      mission: '3 foyers pour étudiants HES-SO',
      access_criteria: 'Étudiants HES-SO Genève',
      procedures: 'Inscription via portail étudiant',
      category: 'Résidences Étudiantes'
    },
    
    // Logements Seniors
    {
      name: 'FLPAI - Fondation des Logements pour Personnes Âgées',
      address: 'Rue des Voisins 15',
      postal_code: '1205',
      city: 'Genève',
      phone_general: '022 308 51 90',
      email_general: 'info@flpai-geneve.ch',
      website: 'https://www.flpai-geneve.ch',
      opening_hours: 'Lun-Ven 8h30-12h, 13h30-17h',
      mission: '500 logements pour seniors autonomes',
      access_criteria: 'Personnes de 65 ans et plus',
      procedures: 'Dossier de candidature',
      category: 'Logements Seniors'
    },
    {
      name: 'IMAD - IEPA',
      address: 'Chemin de la Savonnerie 2',
      postal_code: '1245',
      city: 'Collonge-Bellerive',
      phone_general: '022 420 24 16',
      email_general: 'iepa@imad-ge.ch',
      website: 'https://www.imad-ge.ch/prestations/dop_list_iepa_logements_disponibles/',
      opening_hours: 'Lun-Ven 8h-17h',
      mission: 'Immeubles avec encadrement pour personnes âgées',
      access_criteria: 'Personnes âgées nécessitant un accompagnement',
      procedures: 'Évaluation gériatrique obligatoire',
      category: 'Logements Seniors'
    },
    {
      name: 'Résidence Colladon',
      address: 'Avenue Krieg 7',
      postal_code: '1208',
      city: 'Genève',
      phone_general: '022 730 79 21',
      email_general: 'info@colladon.ch',
      opening_hours: 'Lun-Ven 9h-17h',
      mission: 'Résidence senior privée',
      access_criteria: 'Seniors autonomes ou semi-autonomes',
      category: 'Logements Seniors'
    },
    
    // Régies Immobilières
    {
      name: 'Bernard Nicod',
      address: 'Avenue de la Gare des Eaux-Vives 2',
      postal_code: '1207',
      city: 'Genève',
      phone_general: '022 718 08 88',
      email_general: 'geneve@bn-eg.ch',
      website: 'https://www.bernard-nicod.ch',
      opening_hours: 'Lun-Ven 8h30-12h, 13h30-18h',
      mission: 'Régie immobilière leader en Suisse romande',
      category: 'Régies Immobilières'
    },
    {
      name: 'Moser Vernet & Cie',
      address: 'Rue du Rhône 50',
      postal_code: '1204',
      city: 'Genève',
      phone_general: '022 839 09 00',
      email_general: 'info@moservernet.ch',
      website: 'https://www.moservernet.ch',
      opening_hours: 'Lun-Ven 8h30-12h, 14h-18h',
      mission: 'Gérance de 450 immeubles, 90 employés',
      category: 'Régies Immobilières'
    },
    {
      name: 'Grange & Cie',
      address: 'Rue de la Confédération 8',
      postal_code: '1204',
      city: 'Genève',
      phone_general: '022 707 10 10',
      email_general: 'info@grange.ch',
      website: 'https://www.grange.ch',
      opening_hours: 'Lun-Ven 8h30-12h, 14h-18h',
      mission: 'Régie et agence immobilière genevoise',
      category: 'Régies Immobilières'
    },
    {
      name: 'Comptoir Immobilier',
      address: 'Rue du Mont-Blanc 19',
      postal_code: '1201',
      city: 'Genève',
      phone_general: '022 319 89 89',
      email_general: 'info@comptoir-immo.ch',
      website: 'https://comptoir-immo.ch',
      opening_hours: 'Lun-Ven 8h30-12h, 14h-18h',
      mission: 'Agence immobilière spécialisée location',
      category: 'Régies Immobilières'
    },
    {
      name: 'Gerofinance - Régie du Rhône',
      address: 'Quai du Général-Guisan 2',
      postal_code: '1204',
      city: 'Genève',
      phone_general: '022 809 06 00',
      email_general: 'info@gerofinance.ch',
      website: 'https://www.gerofinance.ch',
      opening_hours: 'Lun-Ven 8h30-12h, 14h-17h30',
      mission: 'Régie immobilière suisse spécialisée',
      category: 'Régies Immobilières'
    }
  ];

  // Contacts d'urgence
  const emergencyContacts = [
    {
      name: 'Urgence Sans-Abri',
      phone_general: '0800 22 22 10',
      description: 'Numéro gratuit d\'urgence pour personnes sans-abri',
      opening_hours: 'Lun-Ven 10h30-20h',
      is_emergency: true,
      category: 'Contacts d\'Urgence'
    },
    {
      name: 'Urgence Vitale',
      phone_general: '144',
      description: 'Secours médical d\'urgence',
      opening_hours: '24h/24',
      is_emergency: true,
      category: 'Contacts d\'Urgence'
    },
    {
      name: 'Plan Grand Froid',
      phone_general: '0800 22 22 10',
      description: 'Dispositif hivernal d\'urgence',
      opening_hours: 'Période hivernale 24h/24',
      is_emergency: true,
      category: 'Contacts d\'Urgence'
    }
  ];

  const housingLinks = [
    // Plateformes de recherche
    {name: 'ImmoStreet.ch', url: 'https://www.immostreet.ch/louer/geneve', description: 'Plateforme de location immobilière', category: 'Autres Ressources'},
    {name: 'Homegate', url: 'https://www.homegate.ch/louer/appartement/canton-geneve/liste-resultats', description: 'Principal portail immobilier suisse', category: 'Autres Ressources'},
    {name: 'ImmoScout24', url: 'https://www.immoscout24.ch/fr/louer/appartement/canton-geneve', description: 'Plateforme de recherche immobilière', category: 'Autres Ressources'},
    {name: 'Ville de Genève - Logement', url: 'https://www.ville-geneve.ch/themes/logement/', description: 'Informations officielles sur le logement', category: 'Autres Ressources'},
    {name: 'Canton de Genève - Logement', url: 'https://www.ge.ch/themes/logement', description: 'Ressources cantonales pour le logement', category: 'Autres Ressources'},
    {name: 'ASLOCA Genève', url: 'https://www.asloca.ch/geneve/', description: 'Association suisse des locataires', category: 'Autres Ressources'}
  ];

  // Insert organizations
  const orgStmt = db.prepare(`INSERT INTO housing_organizations (
    name, address, postal_code, city, phone_general, phone_specialized, 
    email_general, email_specialized, website, opening_hours, 
    contact_person, mission, access_criteria, procedures, 
    transport_access, rates, category_id, is_emergency
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 
    (SELECT id FROM categories WHERE name = ?), ?)`);
  
  housingOrganizations.forEach(org => {
    orgStmt.run(
      org.name, org.address, org.postal_code, org.city,
      org.phone_general, org.phone_specialized,
      org.email_general, org.email_specialized,
      org.website, org.opening_hours,
      org.contact_person, org.mission, org.access_criteria,
      org.procedures, org.transport_access, org.rates,
      org.category, org.is_emergency || 0
    );
  });
  orgStmt.finalize();

  // Insert emergency contacts with a new statement
  const emergencyStmt = db.prepare(`INSERT INTO housing_organizations (
    name, address, postal_code, city, phone_general, phone_specialized, 
    email_general, email_specialized, website, opening_hours, 
    contact_person, mission, access_criteria, procedures, 
    transport_access, rates, category_id, is_emergency
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 
    (SELECT id FROM categories WHERE name = ?), ?)`);
  
  emergencyContacts.forEach(contact => {
    emergencyStmt.run(
      contact.name, null, null, null,
      contact.phone_general, null,
      null, null,
      null, contact.opening_hours,
      null, contact.description, null,
      null, null, null,
      contact.category, contact.is_emergency || 0
    );
  });
  emergencyStmt.finalize();

  const linkStmt = db.prepare(`INSERT INTO housing_links (name, url, description, category_id) 
    VALUES (?, ?, ?, (SELECT id FROM categories WHERE name = ?))`);
  
  housingLinks.forEach(link => {
    linkStmt.run(link.name, link.url, link.description, link.category);
  });
  linkStmt.finalize();
});

module.exports = db;