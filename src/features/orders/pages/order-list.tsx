import OrderFilter from '@/features/orders/components/order-filter';
import OrderTable from '@/features/orders/components/order-table';
import { useOrders } from '@/features/orders/hooks';
import type { OrderQuery } from '@/features/orders/types';
import { Flex } from 'antd';
import { useState } from 'react';

export default function OrderList() {
  const [query, setQuery] = useState<OrderQuery>({
    page: 1,
    pageSize: 10,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });
  const { data, isLoading } = useOrders(query);

  const handleChangeQuery = (query: OrderQuery) =>
    setQuery((prev) => ({
      ...prev,
      ...query,
      page: 1,
    }));

  return (
    <Flex vertical gap={16}>
      <OrderFilter query={query} onFilterChange={handleChangeQuery} />
      <OrderTable data={data?.data ?? []} isLoading={isLoading} />
    </Flex>
  );
}
