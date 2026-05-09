const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());


const products = [
  { id: 101, name: 'Laptop', category: 'electronics', price: 999 },
  { id: 102, name: 'Phone', category: 'electronics', price: 599 }
];

app.get('/v1/products', (req, res) => {
  const { category } = req.query;
  if (category) {
    const filtered = products.filter(p => p.category === category);
    return res.json(filtered);
  }
  res.json(products);
});

app.get('/v1/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});


app.post('/v1/orders', (req, res) => {
  const newOrder = req.body;
  res.status(201).json({ message: "Order created", data: newOrder });
});


app.delete('/v1/orders/:id', (req, res) => {
  res.status(200).json({ message: `Order ${req.params.id} deleted` });
});


app.get('/v1/users/:userId/orders', (req, res) => {
  res.json({ userId: req.params.userId, orders: [] });
});

app.get('/v1/products/:productId/reviews', (req, res) => {
  res.json({ productId: req.params.productId, reviews: ["Great item!", "Fast shipping"] });
});

app.listen(PORT, () => {
  console.log(`API running at http://localhost:${PORT}/v1/`);
});