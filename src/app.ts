import express from 'express';
import authRoutes from './routes/authRoutes';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'RateShield' });
});

app.use('/auth', authRoutes);

export default app;