import type { OrderQuery } from '@/features/orders/types';
import { SearchOutlined } from '@ant-design/icons';
import { Card, DatePicker, Input, Select, Space } from 'antd';

type OrderFilterProps = {
  query: OrderQuery;
  onFilterChange: (query: OrderQuery) => void;
};

export default function OrderFilter({
  query,
  onFilterChange,
}: OrderFilterProps) {
  return (
    <Card>
      <Space>
        <Input
          placeholder="Search by code, name, email..."
          prefix={<SearchOutlined />}
          allowClear
          onChange={(e) =>
            onFilterChange({ search: e.target.value ?? undefined })
          }
        />
        <Select
          placeholder="Order Status"
          allowClear
          options={[
            { label: 'Pending', value: 'PENDING' },
            { label: 'Confirmed', value: 'CONFIRMED' },
            { label: 'Shipping', value: 'SHIPPING' },
            { label: 'Completed', value: 'COMPLETED' },
            { label: 'Canceled', value: 'CANCELED' },
          ]}
          onChange={(value) => onFilterChange({ status: value })}
        />
        <Select
          placeholder="Payment Status"
          allowClear
          options={[
            { label: 'Pending', value: 'PENDING' },
            { label: 'Paid', value: 'PAID' },
          ]}
          onChange={(value) => onFilterChange({ paymentStatus: value })}
        />
        <DatePicker.RangePicker
          onChange={(dates) =>
            onFilterChange({
              from: dates?.[0]?.toISOString() ?? undefined,
              to: dates?.[1]?.toISOString() ?? undefined,
            })
          }
        />
      </Space>
    </Card>
  );
}
