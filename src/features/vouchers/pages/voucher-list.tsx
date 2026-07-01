import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Table,
  Button,
  Space,
  Typography,
  Popconfirm,
  Card,
  Row,
  Col,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  Switch,
  Tag,
  DatePicker,
  Progress,
  Tooltip,
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import type { ColumnsType, TablePaginationConfig } from 'antd/es/table';
import dayjs from 'dayjs';
import {
  useVouchers,
  useCreateVoucher,
  useUpdateVoucher,
  useDeleteVoucher,
} from '../hooks';
import type {
  VoucherListItem,
  VoucherQuery,
  CreateVoucherData,
  VoucherType,
} from '../types';
import { formatCurrency, formatShortDate, getVoucherStatus } from '@/lib/utils';

const { Title, Text } = Typography;
const { RangePicker } = DatePicker;

export default function VoucherList() {
  const navigate = useNavigate();
  const [query, setQuery] = useState<VoucherQuery>({
    page: 1,
    pageSize: 10,
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<VoucherListItem | null>(
    null,
  );
  const [form] = Form.useForm();

  const { data, isLoading } = useVouchers(query);
  const { mutate: create, isPending: isCreating } = useCreateVoucher();
  const { mutate: update, isPending: isUpdating } = useUpdateVoucher();
  const { mutate: remove, isPending: isDeleting } = useDeleteVoucher();

  const openCreate = () => {
    setEditingRecord(null);
    form.resetFields();
    form.setFieldsValue({
      type: 'FIXED',
      oncePerCustomer: true,
      isActive: true,
    });
    setModalOpen(true);
  };

  const openEdit = (record: VoucherListItem) => {
    setEditingRecord(record);
    form.setFieldsValue({
      type: record.type,
      code: record.code,
      value: Number(record.value),
      minOrderValue: Number(record.minOrderValue),
      maxDiscountAmount: Number(record.maxDiscountAmount),
      maxUsed: record.maxUsed,
      oncePerCustomer: record.oncePerCustomer,
      isActive: record.isActive,
      dateRange: [dayjs(record.startAt), dayjs(record.endAt)],
    });
    setModalOpen(true);
  };

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      const payload: CreateVoucherData = {
        type: values.type,
        code: values.code.toUpperCase(),
        value: values.value,
        minOrderValue: values.minOrderValue,
        maxDiscountAmount: values.maxDiscountAmount,
        maxUsed: values.maxUsed,
        oncePerCustomer: values.oncePerCustomer,
        isActive: values.isActive,
        startAt: values.dateRange[0].toISOString(),
        endAt: values.dateRange[1].toISOString(),
      };

      if (editingRecord) {
        update(
          { id: editingRecord.id, data: payload },
          {
            onSuccess: () => {
              setModalOpen(false);
              form.resetFields();
            },
          },
        );
      } else {
        create(payload, {
          onSuccess: () => {
            setModalOpen(false);
            form.resetFields();
          },
        });
      }
    });
  };

  const columns: ColumnsType<VoucherListItem> = [
    {
      title: 'Code',
      dataIndex: 'code',
      key: 'code',
      width: 160,
      render: (code: string) => <Tag className="voucher-code-tag">{code}</Tag>,
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      width: 100,
      render: (type: VoucherType) => (
        <Tag color={type === 'FIXED' ? 'cyan' : 'purple'}>
          {type === 'FIXED' ? 'Fixed' : 'Percent'}
        </Tag>
      ),
    },
    {
      title: 'Value',
      key: 'value',
      width: 120,
      render: (_: unknown, record: VoucherListItem) => (
        <span className="cell-bold">
          {record.type === 'FIXED'
            ? formatCurrency(Number(record.value))
            : `${Number(record.value)}%`}
        </span>
      ),
    },
    {
      title: 'Min Order',
      dataIndex: 'minOrderValue',
      key: 'minOrderValue',
      width: 130,
      render: (val: string) => (
        <Text style={{ opacity: 0.7 }}>{formatCurrency(Number(val))}</Text>
      ),
    },
    {
      title: 'Max Discount',
      dataIndex: 'maxDiscountAmount',
      key: 'maxDiscountAmount',
      width: 130,
      render: (val: string) => (
        <Text style={{ opacity: 0.7 }}>{formatCurrency(Number(val))}</Text>
      ),
    },
    {
      title: 'Usage',
      key: 'usage',
      width: 140,
      render: (_: unknown, record: VoucherListItem) => {
        const pct = Math.round((record.usedCount / record.maxUsed) * 100);
        return (
          <Tooltip title={`${record.usedCount} / ${record.maxUsed} used`}>
            <div>
              <Progress
                percent={pct}
                size="small"
                strokeColor={{
                  '0%': '#6366f1',
                  '100%': '#8b5cf6',
                }}
                format={() => (
                  <span style={{ fontSize: 11 }}>
                    {record.usedCount}/{record.maxUsed}
                  </span>
                )}
              />
            </div>
          </Tooltip>
        );
      },
    },
    {
      title: 'Status',
      key: 'status',
      width: 100,
      render: (_: unknown, record: VoucherListItem) => {
        const s = getVoucherStatus(record);
        return <Tag color={s.color}>{s.label}</Tag>;
      },
    },
    {
      title: 'Validity',
      key: 'validity',
      width: 200,
      render: (_: unknown, record: VoucherListItem) => (
        <div style={{ fontSize: 12, lineHeight: 1.6 }}>
          <div>{formatShortDate(record.startAt)}</div>
          <div style={{ opacity: 0.4 }}>→ {formatShortDate(record.endAt)}</div>
        </div>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      align: 'center',
      render: (_: unknown, record: VoucherListItem) => (
        <Space>
          <Tooltip title="View details">
            <Button
              type="text"
              size="small"
              icon={<EyeOutlined />}
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/vouchers/${record.id}`);
              }}
            />
          </Tooltip>
          <Button
            type="text"
            size="small"
            icon={<EditOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              openEdit(record);
            }}
          />
          <Popconfirm
            title="Delete voucher"
            description="This voucher will be permanently deleted. Continue?"
            onConfirm={() => remove(record.id)}
            onPopupClick={(e) => e.stopPropagation()}
            okText="Delete"
            okButtonProps={{ danger: true, loading: isDeleting }}
          >
            <Button
              type="text"
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={(e) => e.stopPropagation()}
            />
          </Popconfirm>
        </Space>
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
            Vouchers
          </Title>
        </Col>
        <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={openCreate}
            className="btn-gradient"
          >
            Add Voucher
          </Button>
        </Col>
      </Row>

      {/* Filters */}
      <Card style={{ marginBottom: 24 }}>
        <Space wrap>
          <Input
            placeholder="Search by code..."
            prefix={<SearchOutlined style={{ opacity: 0.5 }} />}
            allowClear
            style={{ width: 220 }}
            onChange={(e) =>
              setQuery((prev) => ({
                ...prev,
                search: e.target.value || undefined,
                page: 1,
              }))
            }
          />
          <Select
            placeholder="Status"
            allowClear
            style={{ width: 140 }}
            options={[
              { label: 'Active', value: 'active' },
              { label: 'Inactive', value: 'inactive' },
              { label: 'Expired', value: 'expired' },
            ]}
            onChange={(value) =>
              setQuery((prev) => ({ ...prev, status: value, page: 1 }))
            }
          />
        </Space>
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
            showTotal: (total) => `${total} vouchers`,
          }}
          onChange={handleTableChange}
          scroll={{ x: 1100 }}
          onRow={(record) => ({
            className: 'clickable-row',
            onClick: () => navigate(`/vouchers/${record.id}`),
          })}
        />
      </Card>

      {/* Create / Edit Modal */}
      <Modal
        title={editingRecord ? 'Edit Voucher' : 'Create Voucher'}
        open={modalOpen}
        onOk={handleSubmit}
        onCancel={() => {
          setModalOpen(false);
          form.resetFields();
        }}
        confirmLoading={isCreating || isUpdating}
        okText={editingRecord ? 'Update' : 'Create'}
        okButtonProps={{ className: 'btn-gradient' }}
        width={560}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          requiredMark={false}
          style={{ marginTop: 20 }}
          initialValues={{
            type: 'FIXED',
            oncePerCustomer: true,
            isActive: true,
          }}
        >
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                label="Voucher Type"
                name="type"
                rules={[{ required: true, message: 'Type is required' }]}
              >
                <Select
                  options={[
                    { label: 'Fixed Amount', value: 'FIXED' },
                    { label: 'Percentage', value: 'PERCENTAGE' },
                  ]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="Code"
                name="code"
                rules={[{ required: true, message: 'Code is required' }]}
                normalize={(v: string) => v?.toUpperCase()}
              >
                <Input placeholder="e.g. SUMMER2026" className="cell-mono" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                label="Value"
                name="value"
                rules={[{ required: true, message: 'Required' }]}
              >
                <InputNumber
                  min={0}
                  style={{ width: '100%' }}
                  placeholder="50000"
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="Min Order"
                name="minOrderValue"
                rules={[{ required: true, message: 'Required' }]}
              >
                <InputNumber
                  min={0}
                  style={{ width: '100%' }}
                  placeholder="200000"
                  formatter={(v) =>
                    `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                  }
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="Max Discount"
                name="maxDiscountAmount"
                rules={[{ required: true, message: 'Required' }]}
              >
                <InputNumber
                  min={0}
                  style={{ width: '100%' }}
                  placeholder="100000"
                  formatter={(v) =>
                    `${v}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                  }
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                label="Max Usage"
                name="maxUsed"
                rules={[{ required: true, message: 'Required' }]}
              >
                <InputNumber
                  min={1}
                  style={{ width: '100%' }}
                  placeholder="100"
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                label="Once per customer"
                name="oncePerCustomer"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="Active" name="isActive" valuePropName="checked">
                <Switch />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            label="Validity Period"
            name="dateRange"
            rules={[{ required: true, message: 'Date range is required' }]}
          >
            <RangePicker
              showTime
              style={{ width: '100%' }}
              format="DD/MM/YYYY HH:mm"
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
