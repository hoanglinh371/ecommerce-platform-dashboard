import ProductTable from '@/features/products/components/product-table';
import { useProducts } from '@/features/products/hooks';
import { useState } from 'react';

export default function ProductList() {
  const [query, setQuery] = useState();
  const { data, isLoading } = useProducts(query);

  return (
    <div>
      <ProductTable data={data?.data ?? []} />
    </div>
  );
}
