const express = require('express');
const Product = require('../database/models/product');

const router = express.Router();

router.get('/all', async (req, res) => {
    try {
        const all = await Product.findAll();
        res.json(all);
    } catch (error) {
        res.status(500).json({ status: 'ERR', message: 'Ошибка сервера' });
    }
});

router.get('/:id', async (req, res) => {
    const { id } = req.params;

    if (isNaN(id)) {
        return res.status(400).json({ status: 'ERR', message: 'Неверный ID' });
    }

    try {
        const product = await Product.findOne({ where: { id: +id } });

        if (!product) {
            return res.status(404).json({ status: 'ERR', message: 'Товар не найден' });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ status: 'ERR', message: 'Ошибка сервера' });
    }
});

router.get('/add/:title/:price/:discont_price/:description', async (req, res) => {
    const { title, price, discont_price, description } = req.params;
    try {

        await Product.create({
            title,
            price,
            discont_price: discont_price === 'null' ? null : discont_price,
            description,
            categoryId: 1,
            image: '1.jpeg'
        });
        res.json(`Товар "${title}" добавлен`);
    } catch (error) {
        res.status(500).json({ status: 'ERR', message: 'Ошибка при добавлении' });
    }
});

module.exports = router;