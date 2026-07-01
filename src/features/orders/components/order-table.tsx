import type { OrderListItem } from '@/features/orders/types';
import type { OrderStatus, PaymentStatus, PaymentMethod } from '@/lib/types';
import {
  orderStatusConfig,
  paymentStatusConfig,
  paymentMethodLabels,
} from '@/lib/constants';
import { formatCurrency, formatDate } from '@/lib/utils';
import { EyeOutlined } from '@ant-design/icons';
import { Card, Space, Table, Tag, Tooltip, type TableProps } from 'antd';
import { useNavigate } from 'react-router';

type OrderTableProps = {
  data: OrderListItem[];
  isLoading: boolean;
};

export default function OrderTable({ data, isLoading }: OrderTableProps) {
  const navigate = useNavigate();
  const columns: TableProps<OrderListItem>['columns'] = [
    {
      title: 'Order',
      key: 'order',
      width: 220,
      render: (_, record) => (
        <div>
          <div className="cell-mono">{record.code}</div>
          <div className="cell-secondary" style={{ marginTop: 2 }}>
            {formatDate(record.createdAt)}
          </div>
        </div>
      ),
    },
    {
      title: 'Customer',
      key: 'customer',
      width: 200,
      render: (_, record) => (
        <div>
          <div className="cell-primary">{record.name}</div>
          <div className="cell-secondary">
            {record.user ? record.user.email : record.email}
          </div>
        </div>
      ),
    },
    {
      title: 'Items',
      key: 'items',
      width: 80,
      align: 'center',
      render: (_, record) => (
        <Tag style={{ borderRadius: 12, minWidth: 32, textAlign: 'center' }}>
          {record._count.items}
        </Tag>
      ),
    },
    {
      title: 'Total',
      dataIndex: 'total',
      key: 'total',
      width: 140,
      render: (total: number) => (
        <span className="cell-bold" style={{ color: '#6366f1' }}>
          {formatCurrency(total)}
        </span>
      ),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      width: 120,
      render: (status: OrderStatus) => (
        <Tag color={orderStatusConfig[status].color}>
          {orderStatusConfig[status].label}
        </Tag>
      ),
    },
    {
      title: 'Payment',
      key: 'payment',
      width: 150,
      render: (_, record) => (
        <Space orientation="vertical" size={2}>
          <Tag color={paymentStatusConfig[record.paymentStatus].color}>
            {paymentStatusConfig[record.paymentStatus].label}
          </Tag>
          <span className="cell-secondary">
            {paymentMethodLabels[record.paymentMethod]}
          </span>
        </Space>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 60,
      align: 'center',
      render: (_, record) => (
        <Tooltip title="View details">
          <EyeOutlined
            style={{ fontSize: 16, cursor: 'pointer', color: '#6366f1' }}
            onClick={() => navigate(`/orders/${record.id}`)}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <Card title="Orders">
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={isLoading}
      />
    </Card>
  );
}
