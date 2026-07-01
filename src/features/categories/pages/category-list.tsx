import CategoryTable from '@/features/categories/components/category-table';
import { useCategories } from '@/features/categories/hooks';
import { Flex } from 'antd';

export default function CategoryList() {
  const { data, isLoading } = useCategories();

  return (
    <Flex vertical gap={16}>
      <CategoryTable data={data?.data ?? []} isLoading={isLoading} />
    </Flex>
  );
}
