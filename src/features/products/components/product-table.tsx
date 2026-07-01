import type { ProductListItem, ProductStatus } from '@/features/products/types';
import { formatCurrency } from '@/lib/utils';
import { Button, Card, Image, Popconfirm, Space, Table, Tag } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router';
import { useDeleteProduct } from '@/features/products/hooks';

type ProductTableProps = {
  data: ProductListItem[];
};

const statusColors: Record<ProductStatus, string> = {
  DRAFT: 'default',
  PUBLISHED: 'green',
  ARCHIVED: 'orange',
};

export default function ProductTable({ data }: ProductTableProps) {
  const navigate = useNavigate();
  const { mutate, isPending: isDeleting } = useDeleteProduct();

  const columns: ColumnsType<ProductListItem> = [
    {
      title: 'Product',
      key: 'product',
      width: 360,
      render: (_, record) => (
        <Space>
          <Image
            src={record.thumbnail || undefined}
            alt={record.name}
            width={48}
            height={48}
            style={{ borderRadius: 8, objectFit: 'cover' }}
            fallback="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHJ4PSI4IiBmaWxsPSIjMjYyNjI2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM2NjYiIGZvbnQtc2l6ZT0iMTIiPk5vPC90ZXh0Pjwvc3ZnPg=="
            preview={false}
          />
          <div>
            <div className="cell-primary">{record.name}</div>
            <div className="cell-secondary">{record.handle}</div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: ProductStatus) => (
        <Tag color={statusColors[status]}>{status}</Tag>
      ),
    },
    {
      title: 'Price',
      dataIndex: 'basePrice',
      key: 'basePrice',
      width: 130,
      render: (price: number) => formatCurrency(price),
    },
    {
      title: 'Collection',
      key: 'collection',
      width: 150,
      render: (_, record) => record.collection?.name || '—',
    },
    {
      title: 'Variants',
      key: 'variants',
      width: 90,
      align: 'center',
      render: (_, record) => record._count.variants,
    },
    {
      title: 'Reviews',
      key: 'reviews',
      width: 90,
      align: 'center',
      render: (_, record) => record._count.reviews,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 140,
      align: 'center',
      render: (_, record) => (
        <Space>
          <Button
            type="text"
            size="small"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/products/${record.id}`)}
          />
          <Button
            type="text"
            size="small"
            icon={<EditOutlined />}
            onClick={() => navigate(`/products/${record.id}/edit`)}
          />
          <Popconfirm
            title="Delete product"
            description="Are you sure you want to delete this product?"
            onConfirm={() => mutate(record.id)}
            okText="Delete"
            okButtonProps={{ danger: true, loading: isDeleting }}
          >
            <Button type="text" size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="Products"
      extra={
        <Button
          icon={<PlusOutlined />}
          onClick={() => navigate('/products/create')}
        >
          Thêm
        </Button>
      }
    >
      <Table columns={columns} dataSource={data} />
    </Card>
  );
}
