import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Table,
  Input,
  Space,
  Tag,
  Typography,
  Card,
  Row,
  Col,
  Avatar,
  Tooltip,
} from 'antd';
import {
  SearchOutlined,
  EyeOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
} from '@ant-design/icons';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import { useCustomers } from '../hooks';
import type { CustomerListItem, CustomerQuery } from '../types';
import { formatShortDate } from '@/lib/utils';

const { Title, Text } = Typography;

export default function CustomerList() {
  const navigate = useNavigate();
  const [query, setQuery] = useState<CustomerQuery>({
    page: 1,
    pageSize: 10,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  const { data, isLoading } = useCustomers(query);

  const columns: ColumnsType<CustomerListItem> = [
    {
      title: 'Customer',
      key: 'customer',
      render: (_, record) => (
        <Space>
          <Avatar
            src={record.avatar}
            icon={!record.avatar ? <UserOutlined /> : undefined}
            className={!record.avatar ? 'avatar-gradient' : undefined}
          />
          <div>
            <div className="cell-bold">{record.name}</div>
            <div className="cell-secondary">
              <MailOutlined style={{ marginRight: 4 }} />
              {record.email}
            </div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone',
      width: 150,
      render: (phone: string) => (
        <Space size={4}>
          <PhoneOutlined style={{ opacity: 0.4 }} />
          <Text>{phone}</Text>
        </Space>
      ),
    },
    {
      title: 'Orders',
      key: 'orders',
      width: 100,
      align: 'center',
      render: (_, record) => (
        <Tag
          color={record._count.orders > 0 ? 'purple' : 'default'}
          style={{ borderRadius: 12, minWidth: 36, textAlign: 'center' }}
        >
          {record._count.orders}
        </Tag>
      ),
    },
    {
      title: 'Joined',
      dataIndex: 'createdAt',
      key: 'createdAt',
      width: 140,
      render: (date: string) => (
        <Text style={{ opacity: 0.7 }}>{formatShortDate(date)}</Text>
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
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/customers/${record.id}`);
            }}
          />
        </Tooltip>
      ),
    },
  ];

  const handleTableChange = (pagination: TablePaginationConfig) => {
    setQuery((prev) => ({
      ...prev,
      page: pagination.current || 1,
      pageSize: pagination.pageSize || 10,
    }));
  };

  return (
    <div>
      <Row justify="space-between" align="middle" className="page-header">
        <Col>
          <Title level={4} style={{ margin: 0 }}>
            Customers
          </Title>
        </Col>
      </Row>

      {/* Search */}
      <Card style={{ marginBottom: 24 }}>
        <Input
          placeholder="Search by name, email, phone..."
          prefix={<SearchOutlined style={{ opacity: 0.5 }} />}
          allowClear
          style={{ width: 320 }}
          onChange={(e) =>
            setQuery((prev) => ({
              ...prev,
              search: e.target.value || undefined,
              page: 1,
            }))
          }
        />
      </Card>

      {/* Table */}
      <Card styles={{ body: { padding: 0 } }}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={data?.data}
          loading={isLoading}
          pagination={{
            current: query.page,
            pageSize: query.pageSize,
            total: data?.meta.total,
            showSizeChanger: true,
            showTotal: (total) => `${total} customers`,
          }}
          onChange={handleTableChange}
          onRow={(record) => ({
            className: 'clickable-row',
            onClick: () => navigate(`/customers/${record.id}`),
          })}
        />
      </Card>
    </div>
  );
}
