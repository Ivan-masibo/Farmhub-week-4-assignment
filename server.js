const express = require('express');
const cors = require('cors');

const app = express();

// ✅ Allow frontend requests
app.use(cors({
  origin: 'http://localhost:3000', // frontend address
  credentials: true,
}));

app.use(express.json());

// Example test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend connected successfully!' });
});

app.listen(5000, () => console.log('Server running on http://localhost:5000'));
