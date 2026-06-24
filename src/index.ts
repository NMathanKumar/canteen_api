import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes';
import { errorHandler } from './middlewares/errorHandler';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Welcome to the Canteen Backend API! Please use the /api base path.',
        endpoints: ['/api/menu', '/api/cart', '/api/orders', '/api/payments']
    });
});

app.use('/api', routes);

app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`[SERVER] Canteen Backend running beautifully on http://localhost:${PORT}`);
});
