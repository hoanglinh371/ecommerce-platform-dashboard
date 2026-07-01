import { useProduct } from '@/features/products/hooks';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import {
  Button,
  Card,
  Col,
  Descriptions,
  Flex,
  Image,
  Row,
  Space,
  Table,
  Tag,
} from 'antd';
import { useParams } from 'react-router';

export default function ProductDetail() {
  const { productId } = useParams();
  const { data, isLoading } = useProduct(productId);

  return (
    <Row gutter={[16, 16]}>
      <Col span={16}>
        <Flex vertical gap={16}>
          <Card title={data?.name}>
            <Descriptions
              column={1}
              bordered
              items={[
                {
                  label: 'Handle',
                  children: data?.handle,
                },
                {
                  label: 'Mô tả',
                  children: data?.description,
                },
                {
                  label: 'Giá',
                  children: data?.basePrice,
                },
                {
                  label: 'Trạng thái',
                  children: data?.status,
                },
              ]}
            />
          </Card>

          <Card title="Hình ảnh">
            <Space>
              {data?.images.map((image) => (
                <Image
                  key={image.id}
                  src={image.url}
                  alt={image.alt ?? ''}
                  width={120}
                />
              ))}
            </Space>
          </Card>

          <Card title="Options" extra={<Button>Thêm</Button>}>
            <Descriptions
              column={1}
              bordered
              items={data?.options.map((option) => ({
                label: option.name,
                children: (
                  <Flex justify="space-between">
                    <Space>
                      {option.values.map((value) => (
                        <Tag key={value.id}>{value.value}</Tag>
                      ))}
                    </Space>
                    <Space>
                      <Button type="link" icon={<EditOutlined />} />
                      <Button type="link" icon={<DeleteOutlined />} />
                    </Space>
                  </Flex>
                ),
              }))}
            />
          </Card>

          <Card title="Biến thể">
            <Table
              dataSource={data?.variants}
              columns={[
                {
                  title: 'SKU',
                  dataIndex: 'sku',
                },
                {
                  title: 'Giá',
                  dataIndex: 'price',
                },
                {
                  title: 'Tồn kho',
                  dataIndex: 'stock',
                },
              ]}
            />
          </Card>
        </Flex>
      </Col>
      <Col span={8}>
        <Card title="Tổ chức">
          <Descriptions
            column={1}
            bordered
            items={[
              {
                label: 'Danh mục',
                children: data?.categories.map((c) => c.name).join(', '),
              },
              {
                label: 'Bộ sưu tập',
                children: data?.collection?.name,
              },
              {
                label: 'Thẻ',
                children: data?.tags.map((t) => t.value).join(', '),
              },
            ]}
          />
        </Card>
      </Col>
    </Row>
  );
}
