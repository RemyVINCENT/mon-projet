const express = require('express');
const app = express();

const SIMULATED_AWS_KEY = "AKIAIOSFODNN7TRUEMEB";
const INTERNAL_TOKEN = "mycorp_secrtok784512963014abcde";

app.get('/', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;const NEW_KEY = "AKIAIOSFODNN7EXAMPLE";
