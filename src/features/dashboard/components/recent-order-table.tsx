import type { RecentOrder } from '@/features/dashboard/types';
import { orderStatusConfig, paymentStatusConfig } from '@/lib/constants';
import type { OrderStatus, PaymentStatus } from '@/lib/types';
import { formatCurrency, formatDate } from '@/lib/utils';
import { EyeOutlined } from '@ant-design/icons';
import {
  Button,
  Card,
  Space,
  Table,
  Tag,
  Tooltip,
  Typography,
  type TableProps,
} from 'antd';
import { useNavigate } from 'react-router';

type RecentOrderTableProps = {
  data: RecentOrder[];
};

export default function RecentOrderTable({ data }: RecentOrderTableProps) {
  const navigate = useNavigate();
  const columns: TableProps<RecentOrder>['columns'] = [
    {
      title: 'Đơn hàng',
      render: (_, record) => (
        <Space vertical size={1}>
          <Typography.Text strong>{record.code}</Typography.Text>
          <Typography.Text>{record.name}</Typography.Text>
        </Space>
      ),
    },
    {
      title: 'Tổng cộng',
      dataIndex: 'total',
      align: 'right',
      render: (total: number) => (
        <span className="cell-bold">{formatCurrency(total)}</span>
      ),
    },
    {
      title: 'Trạng thái đơn hàng',
      dataIndex: 'status',
      render: (status: OrderStatus) => (
        <Tag color={orderStatusConfig[status].color}>
          {orderStatusConfig[status].label}
        </Tag>
      ),
    },
    {
      title: 'Trạng thái thanh toán',
      dataIndex: 'paymentStatus',
      render: (ps: PaymentStatus) => (
        <Tag color={paymentStatusConfig[ps].color}>
          {paymentStatusConfig[ps].label}
        </Tag>
      ),
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      render: (d: string) => <Typography.Text>{formatDate(d)}</Typography.Text>,
    },
    {
      align: 'left',
      render: (_, record) => (
        <Tooltip title="Xem chi tiết">
          <Button
            type="link"
            icon={<EyeOutlined />}
            onClick={() => navigate(`/orders/${record.id}`)}
          />
        </Tooltip>
      ),
    },
  ];

  return (
    <Card
      title="Đơn hàng gần đây"
      extra={
        <Button
          type="link"
          onClick={(e) => {
            e.stopPropagation();
            navigate('/orders');
          }}
        >
          Xem đơn hàng →
        </Button>
      }
    >
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        pagination={false}
        scroll={{ x: 500 }}
        onRow={(record) => ({
          className: 'clickable-row',
          onClick: () => navigate(`/orders/${record.id}`),
        })}
      />
    </Card>
  );
}
