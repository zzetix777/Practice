const express = require('express');
const cors = require('cors');
const path = require('path');

const categories = require('./routes/categories');
const sale = require('./routes/sale');
const order = require('./routes/order');
const products = require('./routes/products');
const sequelize = require('./database/database');

const Category = require('./database/models/category');
const Product = require('./database/models/product');

const PORT = 3333;

Category.hasMany(Product);

const app = express();

app.use(cors({ origin: '*' }));

app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/categories', categories);
app.use('/products', products);
app.use('/sale', sale);
app.use('/order', order);

app.listen(PORT, async () => {
    console.log(`Сервер запущен на порту ${PORT}`);
    try {
        await sequelize.sync();
        console.log('База данных синхронизирована');
    } catch (error) {
        console.error('Ошибка синхронизации БД:', error);
    }
});