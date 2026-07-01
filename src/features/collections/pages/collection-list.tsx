import CollectionTable from '@/features/collections/components/collection-table';
import { useCollections } from '@/features/collections/hooks';
import { Flex } from 'antd';

export default function CollectionList() {
  const { data, isLoading } = useCollections();

  return (
    <Flex vertical gap={16}>
      <CollectionTable data={data?.data ?? []} isLoading={isLoading} />
    </Flex>
  );
}
