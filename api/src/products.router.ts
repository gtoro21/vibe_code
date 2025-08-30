import { Router, Request, Response } from 'express';
import { Product } from './types';
import productsData from './data/products.json';

const router = Router();
const products: Product[] = productsData as unknown as Product[];

router.get('/', (req: Request, res: Response) => {
  const { search = '', sort = 'name', order = 'asc', page = '1', limit = '12', available } = req.query as Record<string, string>;

  let list = [...products];
  if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  if (available === 'true') list = list.filter(p => p.isAvailable);
  if (available === 'false') list = list.filter(p => !p.isAvailable);

  const factor = order === 'desc' ? -1 : 1;
  list.sort((a, b) => (sort === 'price' ? (a.price - b.price) : a.name.localeCompare(b.name)) * factor);

  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.max(parseInt(limit, 10) || 12, 1);
  const start = (pageNum - 1) * limitNum;
  const end = start + limitNum;

  const total = list.length;
  const totalPages = Math.ceil(total / limitNum);
  const data = list.slice(start, end);

  res.json({ meta: { page: pageNum, limit: limitNum, total, totalPages }, data });
});

router.get('/:id', (req: Request, res: Response) => {
  const item = products.find(p => p.id === req.params.id);
  if (!item) return res.status(404).json({ message: 'Product not found' });
  res.json(item);
});

export default router;
