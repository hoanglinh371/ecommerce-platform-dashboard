import type { LowStockVariant } from '@/features/dashboard/types';
import { WarningOutlined } from '@ant-design/icons';
import {
  Badge,
  Button,
  Card,
  Space,
  Table,
  Tag,
  Typography,
  type TableProps,
} from 'antd';
import { useNavigate } from 'react-router';

type LowStockTableProps = {
  data: LowStockVariant[];
};

export default function LowStockTable({ data }: LowStockTableProps) {
  const navigate = useNavigate();
  const columns: TableProps<LowStockVariant>['columns'] = [
    {
      title: 'Product',
      key: 'product',
      render: (_, record) => (
        <div>
          <div>{record.product.name}</div>
          {record.sku && <Typography.Text>{record.sku}</Typography.Text>}
        </div>
      ),
    },
    {
      title: 'Stock',
      dataIndex: 'stock',
      key: 'stock',
      width: 80,
      align: 'center',
      render: (stock: number) => (
        <Badge
          count={stock}
          showZero
          style={{
            backgroundColor: stock === 0 ? '#ef4444' : '#f59e0b',
            fontWeight: 700,
          }}
        />
      ),
    },
  ];

  return (
    <Card
      title={
        <Space>
          <WarningOutlined style={{ color: '#f59e0b' }} />
          <span>Low Stock Alerts</span>
          <Tag color="orange" style={{ borderRadius: 12 }}>
            {data.length}
          </Tag>
        </Space>
      }
      extra={
        <Button type="link" onClick={() => navigate('/products')}>
          Quản lý sản phẩm →
        </Button>
      }
    >
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        pagination={false}
        size="small"
        onRow={(record) => ({
          className: 'clickable-row',
          onClick: () => navigate(`/products/${record.product.id}/edit`),
        })}
      />
    </Card>
  );
}
