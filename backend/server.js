require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const { verifyToken, allowRole } = require('./middleware/auth');

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ message: 'API is running' }));
app.use('/api/auth', require('./routes/auth'));

app.get('/api/admin', verifyToken, allowRole('admin'), (req, res) => {
  res.json({ message: 'Welcome to the Admin Dashboard. You can manage users and the application.' });
});
app.get('/api/staff', verifyToken, allowRole('staff', 'admin'), (req, res) => {
  res.json({ message: 'Welcome to the Staff Dashboard. You can manage assigned work.' });
});
app.get('/api/student', verifyToken, allowRole('student', 'staff', 'admin'), (req, res) => {
  res.json({ message: 'Welcome to the Student Dashboard. You can view your learning information.' });
});

app.use((req, res) => res.status(404).json({ message: 'API route not found.' }));

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`)))
  .catch((error) => {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  });
