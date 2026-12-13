const express = require('express');
const router = express.Router();
const { obterLivros, incluir, excluir } = require('../modelo/livro-dao');

router.get('/', async (req, res) => {
    try {
        const livros = await obterLivros();
        res.json(livros);
    } catch (err) {
        res.status(500).json({ mensagem: 'Erro ao obter livros', erro: err });
    }
});

router.post('/', async (req, res) => {
    try {
        await incluir(req.body);
        res.json({ mensagem: 'Inclusao efetuada' });
    } catch (err) {
        res.status(500).json({ mensagem: 'Erro ao incluir livro', erro: err });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await excluir(req.params.id);
        res.json({ mensagem: 'Exclusao efetuada' });
    } catch (err) {
        res.status(500).json({ mensagem: 'Erro ao excluir livro', erro: err });
    }
});

module.exports = router;
