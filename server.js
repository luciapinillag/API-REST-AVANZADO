const express = require('express');
const medicamentosRoutes = require('./Routes/medicamentosRoutes');

const app = express();
const port = 3000;

app.use(express.json());
app.use(medicamentosRoutes);

app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
