import type { OrderItem } from '@/features/orders/types';
import { formatCurrency } from '@/lib/utils';
import { Card, Image, Space, Table, Tag, type TableProps } from 'antd';

type OrderItemTableProps = {
  data: OrderItem[];
};

export default function OrderItemTable({ data }: OrderItemTableProps) {
  const columns: TableProps<OrderItem>['columns'] = [
    {
      title: 'Product',
      key: 'product',
      render: (_, item) => (
        <Space>
          <Image
            src={item.thumbnail || undefined}
            alt={item.name || 'Product'}
            width={44}
            height={44}
            style={{ borderRadius: 8, objectFit: 'cover' }}
            fallback="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDQiIGhlaWdodD0iNDQiIHZpZXdCb3g9IjAgMCA0NCA0NCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDQiIGhlaWdodD0iNDQiIHJ4PSI4IiBmaWxsPSIjMjYyNjI2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM2NjYiIGZvbnQtc2l6ZT0iMTAiPk5vPC90ZXh0Pjwvc3ZnPg=="
            preview={false}
          />
          <div>
            <div className="cell-primary">
              {item.name || 'Deleted product'}
            </div>
            {item.sku && (
              <div className="cell-secondary">SKU: {item.sku}</div>
            )}
            {item.optionValues && Object.keys(item.optionValues).length > 0 && (
              <Space size={4} style={{ marginTop: 2 }}>
                {Object.entries(item.optionValues).map(([key, val]) => (
                  <Tag
                    key={key}
                    style={{ fontSize: 11, margin: 0, borderRadius: 4 }}
                  >
                    {/* {key}: {val} */}
                  </Tag>
                ))}
              </Space>
            )}
          </div>
        </Space>
      ),
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      width: 140,
      align: 'right',
      render: (price: number) => formatCurrency(price),
    },
    {
      title: 'Qty',
      dataIndex: 'quantity',
      key: 'quantity',
      width: 80,
      align: 'center',
    },
    {
      title: 'Subtotal',
      key: 'subtotal',
      width: 140,
      align: 'right',
      render: (_, item) => (
        <span className="cell-bold">
          {formatCurrency(item.price * item.quantity)}
        </span>
      ),
    },
  ];

  return (
    <Card title="Sản phẩm">
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        pagination={false}
        scroll={{ x: 500 }}
      />
    </Card>
  );
}
