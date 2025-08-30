import express from 'express';
import cors from 'cors';
import productsRouter from './products.router';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => res.json({ ok: true, service: 'mini-market-api' }));
app.use('/api/products', productsRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
