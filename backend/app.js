const express = require('express');
const { nanoid } = require('nanoid');
const cors = require('cors');

const app = express();
const port = 3000;

let products = [
  { id: nanoid(6), name: 'Apple MacBook Air 13 M2', category: 'Ультрабуки', description: 'Тонкий и лёгкий ноутбук с чипом Apple M2, 8 ГБ ОЗУ, 256 ГБ SSD.', price: 89990, stock: 5, rating: 4.9 },
  { id: nanoid(6), name: 'Apple MacBook Pro 14 M3', category: 'Профессиональные', description: 'Мощный ноутбук с чипом M3 Pro, дисплеем Liquid Retina XDR, 18 ГБ ОЗУ.', price: 179990, stock: 3, rating: 4.8 },
  { id: nanoid(6), name: 'ASUS ROG Strix G16', category: 'Игровые', description: 'Игровой ноутбук Intel Core i9, RTX 4070, 16 ГБ ОЗУ, 1 ТБ SSD.', price: 129990, stock: 7, rating: 4.7 },
  { id: nanoid(6), name: 'Lenovo ThinkPad X1 Carbon', category: 'Бизнес', description: 'Бизнес-ноутбук Intel Core i7, 16 ГБ ОЗУ, 512 ГБ SSD, защита MIL-SPEC.', price: 114990, stock: 4, rating: 4.6 },
  { id: nanoid(6), name: 'Dell XPS 15', category: 'Мультимедиа', description: 'Ноутбук с OLED-дисплеем 3.5K, Core i7-13700H, 16 ГБ ОЗУ, RTX 4060.', price: 144990, stock: 2, rating: 4.7 },
  { id: nanoid(6), name: 'HP Spectre x360 14', category: 'Трансформеры', description: '2-в-1 ноутбук с OLED-дисплеем, Core i7-1355U, 16 ГБ ОЗУ, 512 ГБ SSD.', price: 99990, stock: 6, rating: 4.5 },
  { id: nanoid(6), name: 'Acer Nitro 5 AN515', category: 'Игровые', description: 'Доступный игровой ноутбук, Core i5-12500H, RTX 3050, 8 ГБ ОЗУ, 512 ГБ.', price: 64990, stock: 10, rating: 4.3 },
  { id: nanoid(6), name: 'Microsoft Surface Laptop 5', category: 'Ультрабуки', description: 'Элегантный ноутбук с сенсорным экраном, Core i5-1235U, 8 ГБ ОЗУ.', price: 79990, stock: 5, rating: 4.4 },
  { id: nanoid(6), name: 'Huawei MateBook D16', category: 'Офисные', description: 'Офисный ноутбук 16" IPS, Core i7-12700H, 16 ГБ ОЗУ, 512 ГБ SSD.', price: 59990, stock: 8, rating: 4.2 },
  { id: nanoid(6), name: 'MSI Raider GE78 HX', category: 'Игровые', description: 'Флагманский игровой ноутбук, Core i9-14900HX, RTX 4090, 32 ГБ ОЗУ.', price: 249990, stock: 2, rating: 4.9 },
  { id: nanoid(6), name: 'Xiaomi Book Pro 14', category: 'Ультрабуки', description: 'Лёгкий ноутбук с OLED-экраном 2.8K, Core i7-1260P, 16 ГБ ОЗУ.', price: 74990, stock: 9, rating: 4.5 },
];

app.use(express.json());

app.use(cors({
  origin: 'http://localhost:3001',
  methods: ['GET', 'POST', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use((req, res, next) => {
  res.on('finish', () => {
    console.log(`[${new Date().toISOString()}] [${req.method}] ${res.statusCode} ${req.path}`);
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
      console.log('Body:', req.body);
    }
  });
  next();
});

function findProductOr404(id, res) {
  const product = products.find(p => p.id === id);
  if (!product) {
    res.status(404).json({ error: 'Product not found' });
    return null;
  }
  return product;
}

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (!product) return;
  res.json(product);
});

app.post('/api/products', (req, res) => {
  const { name, category, description, price, stock, rating } = req.body;
  if (!name || !category || !description || price == null || stock == null) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const newProduct = {
    id: nanoid(6),
    name: name.trim(),
    category: category.trim(),
    description: description.trim(),
    price: Number(price),
    stock: Number(stock),
    rating: rating != null ? Number(rating) : null,
  };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.patch('/api/products/:id', (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (!product) return;
  const { name, category, description, price, stock, rating } = req.body;
  if (name !== undefined) product.name = name.trim();
  if (category !== undefined) product.category = category.trim();
  if (description !== undefined) product.description = description.trim();
  if (price !== undefined) product.price = Number(price);
  if (stock !== undefined) product.stock = Number(stock);
  if (rating !== undefined) product.rating = Number(rating);
  res.json(product);
});

app.delete('/api/products/:id', (req, res) => {
  const exists = products.some(p => p.id === req.params.id);
  if (!exists) return res.status(404).json({ error: 'Product not found' });
  products = products.filter(p => p.id !== req.params.id);
  res.status(204).send();
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});
