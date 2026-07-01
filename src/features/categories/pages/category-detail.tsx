import { useCategory } from '@/features/categories/hooks';
import ProductTable from '@/features/products/components/product-table';
import { Card, Col, Descriptions, Row, type DescriptionsProps } from 'antd';
import { useParams } from 'react-router';

export default function CategoryDetail() {
  const { categoryId } = useParams();
  const { data, isLoading } = useCategory(categoryId);

  const items: DescriptionsProps['items'] = [
    {
      label: 'Handle',
      children: data?.handle,
    },
    {
      label: 'parent',
      children: data?.parent?.name ?? '-',
    },
  ];

  return (
    <Row gutter={[16, 16]}>
      <Col span={16}>
        <Card title={data?.name}>
          <Descriptions bordered column={1} items={items} />
        </Card>
      </Col>
      <Col span={24}>
        <ProductTable data={[]} />
      </Col>
    </Row>
  );
}
