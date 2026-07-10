const express = require('express');
const cors = require('cors');

// Initialize the Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Allows requests from our React frontend (running on port 5173)
app.use(express.json()); // Allows us to parse JSON bodies in POST requests

// Mock Database (We will connect a real database like MongoDB or PostgreSQL later)
const products = [
  { 
    id: 1, 
    title: 'Heavy-Duty Smart Plug (16A)', 
    price: '899', 
    category: 'Automation',
    imageUrl: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&q=80&w=400'
  },
  { 
    id: 2, 
    title: 'Warm White LED Strip (5m)', 
    price: '1299', 
    category: 'Lighting',
    imageUrl: 'https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=400'
  },
  { 
    id: 3, 
    title: 'Universal IR Blaster Hub', 
    price: '1499', 
    category: 'Controllers',
    imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=400'
  },
  { 
    id: 5, 
    title: 'Smart Fan Retrofit Node', 
    price: '1199', 
    category: 'Automation',
    imageUrl: 'https://images.unsplash.com/photo-1517373116369-9bdb8cdc9f62?auto=format&fit=crop&q=80&w=400'
  }
];

// --- API Endpoints ---

// 1. Root route to test if server is alive
app.get('/', (req, res) => {
  res.send('HomeMate API is running!');
});

// 2. Route to fetch all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});