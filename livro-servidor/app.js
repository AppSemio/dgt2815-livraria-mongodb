const express = require('express');
const cors = require('cors');
const livroRouter = require('./routes/livros');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/livros', livroRouter);

app.listen(3030, () => {
    console.log('Servidor rodando na porta 3030!');
});
