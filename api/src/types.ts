export type Product = {
  id: string;
  name: string;
  price: number;
  isAvailable: boolean;
  category?: string;
  image: string;
};

export type ProductsQuery = {
  search?: string;
  sort?: 'price' | 'name';
  order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
  available?: boolean;
};
