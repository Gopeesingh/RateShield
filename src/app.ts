import express from 'express';
import authRoutes from './routes/authRoutes';
import keyRoutes from './routes/keyRoutes';
import protectedRoutes from './routes/protectedRoutes';
import swaggerUi from 'swagger-ui-express';
import { swaggerSpec } from './config/swagger';

const app = express();

app.use(express.json());

/**
 * @swagger
 * /health:
 *   get:
 *     tags: [Health]
 *     summary: Health check
 *     responses:
 *       200:
 *         description: Service is healthy
 */
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'RateShield' });
});

app.use('/auth', authRoutes);
app.use('/keys', keyRoutes);
app.use('/protected', protectedRoutes);
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default app;