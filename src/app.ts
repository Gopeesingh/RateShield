import express from 'express';
import authRoutes from './routes/authRoutes';
import keyRoutes from './routes/keyRoutes';
import protectedRoutes from './routes/protectedRoutes';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'RateShield' });
});

app.use('/auth', authRoutes);
app.use('/keys', keyRoutes);
app.use('/protected', protectedRoutes);

export default app;