const express = require('express');
const mysql = require('mysql');
const fs = require('fs');

// Leer configuración desde mcp.json (ruta absoluta)
const config = JSON.parse(fs.readFileSync('C:/Users/Gisselle/AppData/Roaming/Code/User/mcp.json', 'utf8'));

const app = express();
const port = process.env.PORT || 3000;

const db = mysql.createConnection({
  host: config.mcpServers.mysql.env.MYSQL_HOST,
  user: config.mcpServers.mysql.env.MYSQL_USER,
  password: config.mcpServers.mysql.env.MYSQL_PASSWORD,
  database: config.mcpServers.mysql.env.MYSQL_DATABASE,
  port: parseInt(config.mcpServers.mysql.env.MYSQL_PORT) || 3306,
  insecureAuth: true
});

db.connect(err => {
  if (err) {
    console.error('Error de conexión MySQL:', err);
    process.exit(1);
  }
  console.log('Conectado a MySQL');
});

app.get('/api/status', (req, res) => {
  db.query('SELECT 1 AS status', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ mysql: 'ok', result: results });
  });
});

app.listen(port, () => {
  console.log(`Backend MCP escuchando en puerto ${port}`);
});
