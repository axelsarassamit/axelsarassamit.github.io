const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ROOT_DIR = __dirname;

const BLOCKED_PREFIXES = [
  '/node_modules',
  '/src',
  '/server.js',
  '/package.json',
  '/package-lock.json',
];

app.use((req, res, next) => {
  const reqPath = req.path.toLowerCase();
  if (
    BLOCKED_PREFIXES.some(
      (prefix) => reqPath === prefix || reqPath.startsWith(`${prefix}/`)
    )
  ) {
    return res.status(404).send('Not Found');
  }
  return next();
});

app.use(
  express.static(ROOT_DIR, {
    dotfiles: 'ignore',
    extensions: ['html'],
    index: ['index.html'],
  })
);

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Static portfolio server running at http://0.0.0.0:${PORT}`);
});
