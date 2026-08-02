import express from 'express';
import postRoutes from './routes/post.routes.js';
import userRoutes from './routes/user.routes.js';

const app = express();

app.use(express.json());

app.use('/api/v1', postRoutes);
app.use('/api/v1', userRoutes);

// Root Route
app.get('/', (req, res) => {
  res.send('Server running successfully!');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});