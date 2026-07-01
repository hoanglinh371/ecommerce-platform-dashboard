import { useNavigate, useParams } from 'react-router';
import {
  Button,
  Card,
  Col,
  Descriptions,
  Divider,
  Progress,
  Row,
  Space,
  Table,
  Tag,
  Typography,
} from 'antd';
import {
  ArrowLeftOutlined,
  CalendarOutlined,
  ShoppingCartOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { useVoucher } from '../hooks';
import type { VoucherUsageItem } from '../types';
import { formatCurrency, formatDate, getVoucherStatus } from '@/lib/utils';
import PageLoading from '@/components/ui/page-loading';

const { Title, Text } = Typography;

export default function VoucherDetail() {
  const { voucherId } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useVoucher(voucherId);

  if (isLoading || !data) {
    return <PageLoading />;
  }

  const voucher = data.data;

  const status = getVoucherStatus(voucher);
  const usagePct = Math.round((voucher.usedCount / voucher.maxUsed) * 100);

  const usageColumns: ColumnsType<VoucherUsageItem> = [
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      render: (email: string) => (
        <Text className="cell-primary">{email}</Text>
      ),
    },
    {
      title: 'Order',
      key: 'order',
      width: 220,
      render: (_: unknown, record: VoucherUsageItem) => (
        <Space>
          <ShoppingCartOutlined style={{ opacity: 0.5 }} />
          <a
            onClick={(e) => {
              e.preventDefault();
              navigate(`/orders/${record.order.id}`);
            }}
            className="cell-mono"
            style={{ color: '#6366f1', cursor: 'pointer' }}
          >
            {record.order.code}
          </a>
        </Space>
      ),
    },
    {
      title: 'Order Total',
      key: 'orderTotal',
      width: 150,
      align: 'right',
      render: (_: unknown, record: VoucherUsageItem) => (
        <span className="cell-bold">
          {formatCurrency(record.order.total)}
        </span>
      ),
    },
    {
      title: 'Used At',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 180,
      render: (date: string) => (
        <Text style={{ opacity: 0.7 }}>{formatDate(date)}</Text>
      ),
    },
  ];

  return (
    <div>
      {/* Header */}
      <Row justify="space-between" align="middle" className="page-header">
        <Col>
          <Space>
            <Button
              type="text"
              icon={<ArrowLeftOutlined />}
              onClick={() => navigate('/vouchers')}
            />
            <Title level={4} style={{ margin: 0 }}>
              <Tag className="voucher-code-tag" style={{ fontSize: 15, fontWeight: 700, padding: '4px 14px', marginRight: 12 }}>
                {voucher.code}
              </Tag>
            </Title>
            <Tag color={status.color}>{status.label}</Tag>
          </Space>
        </Col>
        <Col>
          <Text style={{ opacity: 0.5 }}>
            Created {formatDate(voucher.createdAt)}
          </Text>
        </Col>
      </Row>

      <Row gutter={24}>
        {/* Left Column — Voucher Info */}
        <Col xs={24} lg={16}>
          {/* Voucher Details */}
          <Card title="Voucher Details" style={{ marginBottom: 24 }}>
            <Descriptions
              column={{ xs: 1, sm: 2, lg: 3 }}
              size="middle"
              colon={false}
            >
              <Descriptions.Item label="Type">
                <Tag color={voucher.type === 'FIXED' ? 'cyan' : 'purple'}>
                  {voucher.type === 'FIXED' ? 'Fixed Amount' : 'Percentage'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Value">
                <span className="cell-bold" style={{ fontSize: 16 }}>
                  {voucher.type === 'FIXED'
                    ? formatCurrency(Number(voucher.value))
                    : `${Number(voucher.value)}%`}
                </span>
              </Descriptions.Item>
              <Descriptions.Item label="Once per Customer">
                <Tag color={voucher.oncePerCustomer ? 'green' : 'default'}>
                  {voucher.oncePerCustomer ? 'Yes' : 'No'}
                </Tag>
              </Descriptions.Item>
              <Descriptions.Item label="Min Order Value">
                {formatCurrency(Number(voucher.minOrderValue))}
              </Descriptions.Item>
              <Descriptions.Item label="Max Discount">
                {formatCurrency(Number(voucher.maxDiscountAmount))}
              </Descriptions.Item>
              <Descriptions.Item label="Active">
                <Tag color={voucher.isActive ? 'green' : 'default'}>
                  {voucher.isActive ? 'Yes' : 'No'}
                </Tag>
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* Usage History */}
          <Card
            title={
              <Space>
                <span>Usage History</span>
                <Tag style={{ borderRadius: 12, fontSize: 11, padding: '0 8px' }}>
                  {voucher._count.usages} total
                </Tag>
              </Space>
            }
            style={{ marginBottom: 24 }}
            styles={{ body: { padding: 0 } }}
          >
            <Table
              rowKey="id"
              columns={usageColumns}
              dataSource={voucher.usages}
              pagination={false}
              scroll={{ x: 600 }}
              locale={{
                emptyText: (
                  <div style={{ padding: 40, textAlign: 'center' }}>
                    <Text style={{ opacity: 0.5 }}>No usage records yet</Text>
                  </div>
                ),
              }}
            />
          </Card>
        </Col>

        {/* Right Column — Stats & Timeline */}
        <Col xs={24} lg={8}>
          {/* Usage Stats */}
          <Card title="Usage" style={{ marginBottom: 24 }}>
            <div style={{ textAlign: 'center', marginBottom: 16 }}>
              <Progress
                type="dashboard"
                percent={usagePct}
                strokeColor={{
                  '0%': '#6366f1',
                  '100%': '#8b5cf6',
                }}
                format={() => (
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 700, lineHeight: 1.2 }}>
                      {voucher.usedCount}
                    </div>
                    <div className="cell-secondary">
                      of {voucher.maxUsed}
                    </div>
                  </div>
                )}
              />
            </div>
            <Divider style={{ margin: '12px 0' }} />
            <Descriptions column={1} size="small" colon={false}>
              <Descriptions.Item label="Remaining">
                <Text strong>
                  {Math.max(0, voucher.maxUsed - voucher.usedCount)}
                </Text>
              </Descriptions.Item>
              <Descriptions.Item label="Usage Rate">
                <Text strong>{usagePct}%</Text>
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* Validity Period */}
          <Card
            title={
              <Space>
                <CalendarOutlined />
                <span>Validity Period</span>
              </Space>
            }
            style={{ marginBottom: 24 }}
          >
            <Descriptions column={1} size="small" colon={false}>
              <Descriptions.Item label="Start Date">
                <Text>{formatDate(voucher.startAt)}</Text>
              </Descriptions.Item>
              <Descriptions.Item label="End Date">
                <Text>{formatDate(voucher.endAt)}</Text>
              </Descriptions.Item>
              <Descriptions.Item label="Status">
                <Tag color={status.color}>{status.label}</Tag>
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
