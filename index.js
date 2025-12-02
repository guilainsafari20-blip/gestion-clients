const express = require('express');
const app = express();
const port = 3000;

const clientsRoutes = require('./routes/clients'); // <-- Important

app.use(express.json());
app.use('/clients', clientsRoutes); // <-- Important

app.get('/', (req, res) => {
  res.send(`
    <h1>Bienvenue chez Guilain</h1>
    <p>Bienvenue sur notre application de gestion !</p>
    <p>Nous sommes ravis de vous accueillir ici...</p>
    <p1>Nous sommes là pour satisfaire vos besoins🤝😊</p>
    <p><a href="/clients">Voir la liste des articles</a></p>

  `);
});

app.listen(port, () => {
  console.log(`Serveur lancé sur http://localhost:${port}`);
});
