const express = require('express');
const app = express();

//Import des routes
const linkRoutes = require('./routes/links');

// logger(middleware : effectué avant le traitement de la requête http reçue)
app.use((req,res,next)=>{
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// Routes de base
app.get('/', (req, res) => {
    res.send('Bienvenue sur le mini-reddit')
});

//Monter les routes des liens
app.use('/api/links', linkRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log('Server started on port ${PORT}');
})