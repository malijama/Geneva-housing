const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/categories', (req, res) => {
  db.all('SELECT * FROM categories ORDER BY name', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.get('/api/categories/:id/links', (req, res) => {
  const { id } = req.params;
  db.all(
    'SELECT * FROM housing_links WHERE category_id = ? AND is_active = 1 ORDER BY name',
    [id],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    }
  );
});

// New endpoint for organizations
app.get('/api/organizations', (req, res) => {
  const { category, search, emergency } = req.query;
  let query = `
    SELECT ho.*, c.name as category_name, c.icon as category_icon 
    FROM housing_organizations ho 
    JOIN categories c ON ho.category_id = c.id 
    WHERE ho.is_active = 1
  `;
  let params = [];

  if (category) {
    query += ' AND c.name = ?';
    params.push(category);
  }

  if (emergency === 'true') {
    query += ' AND ho.is_emergency = 1';
  }

  if (search) {
    query += ' AND (ho.name LIKE ? OR ho.mission LIKE ? OR ho.address LIKE ?)';
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }

  query += ' ORDER BY ho.is_emergency DESC, c.name, ho.name';

  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.get('/api/categories/:id/organizations', (req, res) => {
  const { id } = req.params;
  db.all(
    'SELECT * FROM housing_organizations WHERE category_id = ? AND is_active = 1 ORDER BY is_emergency DESC, name',
    [id],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    }
  );
});

app.get('/api/links', (req, res) => {
  const { category, search } = req.query;
  let query = `
    SELECT hl.*, c.name as category_name, c.icon as category_icon 
    FROM housing_links hl 
    JOIN categories c ON hl.category_id = c.id 
    WHERE hl.is_active = 1
  `;
  let params = [];

  if (category) {
    query += ' AND c.name = ?';
    params.push(category);
  }

  if (search) {
    query += ' AND (hl.name LIKE ? OR hl.description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  query += ' ORDER BY c.name, hl.name';

  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

app.get('/api/search', (req, res) => {
  const { q, type = 'all' } = req.query;
  if (!q) {
    return res.json({ links: [], organizations: [] });
  }

  const results = { links: [], organizations: [] };
  let completed = 0;

  if (type === 'all' || type === 'links') {
    const linksQuery = `
      SELECT hl.*, c.name as category_name, c.icon as category_icon 
      FROM housing_links hl 
      JOIN categories c ON hl.category_id = c.id 
      WHERE hl.is_active = 1 
      AND (hl.name LIKE ? OR hl.description LIKE ? OR c.name LIKE ?)
      ORDER BY c.name, hl.name
    `;

    db.all(linksQuery, [`%${q}%`, `%${q}%`, `%${q}%`], (err, rows) => {
      if (err) {
        console.error('Links search error:', err);
      } else {
        results.links = rows;
      }
      completed++;
      if (completed === 2 || type === 'links') {
        res.json(type === 'links' ? results.links : results);
      }
    });
  }

  if (type === 'all' || type === 'organizations') {
    const orgsQuery = `
      SELECT ho.*, c.name as category_name, c.icon as category_icon 
      FROM housing_organizations ho 
      JOIN categories c ON ho.category_id = c.id 
      WHERE ho.is_active = 1 
      AND (ho.name LIKE ? OR ho.mission LIKE ? OR ho.address LIKE ? OR c.name LIKE ?)
      ORDER BY ho.is_emergency DESC, c.name, ho.name
    `;

    db.all(orgsQuery, [`%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`], (err, rows) => {
      if (err) {
        console.error('Organizations search error:', err);
      } else {
        results.organizations = rows;
      }
      completed++;
      if (completed === 2 || type === 'organizations') {
        res.json(type === 'organizations' ? results.organizations : results);
      }
    });
  }
});

app.use(express.static(path.join(__dirname, '../frontend')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
  console.log(`API disponible sur http://localhost:${PORT}/api`);
});