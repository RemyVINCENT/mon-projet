const express = require('express');
const app = express();

const AWS_KEY = process.env.AWS_KEY;
const INTERNAL_TOKEN = process.env.INTERNAL_TOKEN;
const DB_PASSWORD = process.env.DB_PASSWORD;

if (!AWS_KEY || !INTERNAL_TOKEN || !DB_PASSWORD) {
  console.error('ERREUR: secrets manquants dans les variables d\'environnement');
  process.exit(1);
}

app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
