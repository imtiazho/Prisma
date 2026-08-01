import express from 'express';
import postRoutes from './routes/post.routes.js';

const app = express();

app.use(express.json());

app.use('/api/v1', postRoutes);

// Root Route
app.get('/', (req, res) => {
  res.send('Server running successfully!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});