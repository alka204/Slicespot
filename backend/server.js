import express from 'express';
import cors from 'cors';
import { categories, restaurants, getMenuByRestaurant } from './data/mockData.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'SliceSpot API is running' });
});

// Categories
app.get('/api/categories', (req, res) => {
  res.json(categories);
});

// Restaurants - with optional filters
app.get('/api/restaurants', (req, res) => {
  const { category, q } = req.query;
  let result = restaurants;
  if (category && category !== 'all') {
    result = result.filter((r) => r.category === category);
  }
  if (q) {
    const query = q.toLowerCase();
    result = result.filter(
      (r) =>
        r.name.toLowerCase().includes(query) ||
        r.address.toLowerCase().includes(query) ||
        r.category.toLowerCase().includes(query)
    );
  }
  res.json(result);
});

// Single restaurant
app.get('/api/restaurants/:id', (req, res) => {
  const restaurant = restaurants.find((r) => r.id === req.params.id);
  if (!restaurant) {
    return res.status(404).json({ error: 'Restaurant not found' });
  }
  res.json(restaurant);
});

// Restaurant menu
app.get('/api/restaurants/:id/menu', (req, res) => {
  const restaurant = restaurants.find((r) => r.id === req.params.id);
  if (!restaurant) {
    return res.status(404).json({ error: 'Restaurant not found' });
  }
  const menu = getMenuByRestaurant(req.params.id);
  res.json(menu);
});

app.listen(PORT, () => {
  console.log(`SliceSpot API running at http://localhost:${PORT}`);
});
