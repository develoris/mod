const express = require('express');
const path = require('path');

const siteRoutes = require('./src/routes/siteRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src', 'views'));

app.use(express.static(path.join(__dirname, 'src', 'public')));

app.use('/', siteRoutes);

app.use((req, res) => {
  res.status(404).render('layouts/main', {
    page: '404',
    title: 'Page Not Found | Ministry of Digital',
    currentPath: req.path
  });
});

app.listen(PORT, () => {
  console.log(`Ministry of Digital running on http://localhost:${PORT}`);
});
