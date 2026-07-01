import { useNavigate, useParams } from 'react-router';
import {
  Avatar,
  Button,
  Card,
  Col,
  Descriptions,
  Divider,
  Row,
  Space,
  Table,
  Tag,
  Typography,
} from 'antd';
import {
  ArrowLeftOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  ShoppingCartOutlined,
  StarOutlined,
  CalendarOutlined,
  CheckCircleOutlined,
} from '@ant-design/icons';
import type { ColumnsType } from 'antd/es/table';
import { useCustomer } from '../hooks';
import type { CustomerOrder, OrderStatus, PaymentStatus } from '../types';
import { orderStatusConfig, paymentStatusConfig } from '@/lib/constants';
import { formatCurrency, formatDate } from '@/lib/utils';
import PageLoading from '@/components/ui/page-loading';

const { Title, Text } = Typography;

export default function CustomerDetail() {
  const { customerId } = useParams();
  const navigate = useNavigate();
  const { data, isLoading } = useCustomer(customerId);

  if (isLoading || !data) {
    return <PageLoading />;
  }

  const customer = data.data;

  const orderColumns: ColumnsType<CustomerOrder> = [
    {
      title: 'Order',
      key: 'order',
      render: (_, record) => (
        <div>
          <a
            onClick={(e) => {
              e.preventDefault();
              navigate(`/orders/${record.id}`);
            }}
            className="cell-mono"
            style={{ color: '#6366f1', cursor: 'pointer' }}
          >
            {record.code}
          </a>
          <div className="cell-secondary" style={{ marginTop: 2 }}>
            {formatDate(record.createdAt)}
          </div>
        </div>
      ),
    },
    {
      title: 'Total',
      dataIndex: 'total',
      key: 'total',
      width: 140,
      align: 'right',
      render: (total: number) => (
        <span className="cell-bold">{formatCurrency(total)}</span>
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
      dataIndex: 'paymentStatus',
      key: 'paymentStatus',
      width: 100,
      render: (status: PaymentStatus) => (
        <Tag color={paymentStatusConfig[status].color}>
          {paymentStatusConfig[status].label}
        </Tag>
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
              onClick={() => navigate('/customers')}
            />
            <Avatar
              src={customer.avatar}
              size={40}
              icon={!customer.avatar ? <UserOutlined /> : undefined}
              className={!customer.avatar ? 'avatar-gradient' : undefined}
            />
            <div>
              <Title level={4} style={{ margin: 0 }}>
                {customer.name}
              </Title>
              <Text className="cell-secondary">{customer.email}</Text>
            </div>
          </Space>
        </Col>
        <Col>
          <Text style={{ opacity: 0.5 }}>
            <CalendarOutlined style={{ marginRight: 6 }} />
            Joined {formatDate(customer.createdAt)}
          </Text>
        </Col>
      </Row>

      <Row gutter={24}>
        {/* Left Column — Orders */}
        <Col xs={24} lg={16}>
          <Card
            title={
              <Space>
                <ShoppingCartOutlined />
                <span>Recent Orders</span>
                <Tag style={{ borderRadius: 12, fontSize: 11, padding: '0 8px' }}>
                  {customer._count.orders} total
                </Tag>
              </Space>
            }
            style={{ marginBottom: 24 }}
            styles={{ body: { padding: 0 } }}
          >
            <Table
              rowKey="id"
              columns={orderColumns}
              dataSource={customer.orders}
              pagination={false}
              scroll={{ x: 500 }}
              onRow={(record) => ({
                className: 'clickable-row',
                onClick: () => navigate(`/orders/${record.id}`),
              })}
              locale={{
                emptyText: (
                  <div style={{ padding: 40, textAlign: 'center' }}>
                    <Text style={{ opacity: 0.5 }}>No orders yet</Text>
                  </div>
                ),
              }}
            />
          </Card>
        </Col>

        {/* Right Column — Info & Addresses */}
        <Col xs={24} lg={8}>
          {/* Contact Info */}
          <Card title="Contact Information" style={{ marginBottom: 24 }}>
            <Descriptions column={1} size="small" colon={false}>
              <Descriptions.Item
                label={<UserOutlined style={{ opacity: 0.5 }} />}
              >
                <Text strong>{customer.name}</Text>
              </Descriptions.Item>
              <Descriptions.Item
                label={<MailOutlined style={{ opacity: 0.5 }} />}
              >
                {customer.email}
              </Descriptions.Item>
              <Descriptions.Item
                label={<PhoneOutlined style={{ opacity: 0.5 }} />}
              >
                {customer.phone}
              </Descriptions.Item>
            </Descriptions>
            <Divider style={{ margin: '12px 0' }} />
            <Row gutter={16}>
              <Col span={12}>
                <div style={{ textAlign: 'center' }}>
                  <div
                    className="gradient-text"
                    style={{
                      fontSize: 24,
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                    }}
                  >
                    {customer._count.orders}
                  </div>
                  <Text className="cell-secondary">
                    <ShoppingCartOutlined style={{ marginRight: 4 }} />
                    Orders
                  </Text>
                </div>
              </Col>
              <Col span={12}>
                <div style={{ textAlign: 'center' }}>
                  <div
                    className="gradient-text"
                    style={{
                      fontSize: 24,
                      fontWeight: 700,
                      background: 'linear-gradient(135deg, #f59e0b, #f97316)',
                    }}
                  >
                    {customer._count.reviews}
                  </div>
                  <Text className="cell-secondary">
                    <StarOutlined style={{ marginRight: 4 }} />
                    Reviews
                  </Text>
                </div>
              </Col>
            </Row>
          </Card>

          {/* Addresses */}
          <Card
            title={
              <Space>
                <EnvironmentOutlined />
                <span>Addresses</span>
                <Tag style={{ borderRadius: 12, fontSize: 11, padding: '0 8px' }}>
                  {customer.addresses.length}
                </Tag>
              </Space>
            }
            style={{ marginBottom: 24 }}
          >
            {customer.addresses.length === 0 ? (
              <Text style={{ opacity: 0.5 }}>No saved addresses</Text>
            ) : (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                }}
              >
                {customer.addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className={`address-card ${addr.isDefault ? 'address-card--default' : ''}`}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 4,
                      }}
                    >
                      <Text strong style={{ fontSize: 13 }}>
                        {addr.name}
                      </Text>
                      {addr.isDefault && (
                        <Tag
                          icon={<CheckCircleOutlined />}
                          color="purple"
                          style={{ fontSize: 11, borderRadius: 4 }}
                        >
                          Default
                        </Tag>
                      )}
                    </div>
                    <Text className="cell-secondary" style={{ display: 'block' }}>
                      {addr.phone}
                    </Text>
                    <Text
                      style={{
                        fontSize: 12,
                        opacity: 0.7,
                        display: 'block',
                        marginTop: 4,
                        lineHeight: 1.5,
                      }}
                    >
                      {addr.line}
                      <br />
                      {addr.ward}, {addr.district}
                      <br />
                      {addr.city}
                    </Text>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  );
}
