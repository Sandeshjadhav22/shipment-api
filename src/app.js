import express from 'express';
import orderRoutes from './api/v1/orders/order.routes.js';

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP' });
});

//  order routes
app.use('/api/v1/order', orderRoutes);

export default app;