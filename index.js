const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// In-memory items store
let items = [];

// Routes
app.get('/', (req, res) => res.render('welcome'));
app.get('/form', (req, res) => res.render('index'));
app.post('/submit', (req, res) => {
  const { name, email, phone, password } = req.body;
  let passwordStrength = "Weak";
  if (password.length >= 10) passwordStrength = "Strong";
  else if (password.length >= 6) passwordStrength = "Medium";
  res.render('result', { name, email, phone, passwordStrength });
});
app.get('/items', (req, res) => res.render('items'));

// API for Task 5
app.get('/api/items', (req, res) => res.json(items));
app.post('/api/items', (req, res) => {
  const { name } = req.body;
  const id = items.length + 1;
  items.push({ id, name });
  res.json({ success: true });
});
app.put('/api/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  if (item) item.name = req.body.name;
  res.json({ success: true });
});
app.delete('/api/items/:id', (req, res) => {
  items = items.filter(i => i.id !== parseInt(req.params.id));
  res.json({ success: true });
});

// View engine
app.set('view engine', 'ejs');

app.listen(PORT, () => console.log(`✅Server running at http://localhost:${PORT}`));
