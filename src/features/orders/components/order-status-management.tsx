import { paymentMethodLabels } from '@/lib/constants';
import { useUpdateOrder } from '@/features/orders/hooks';
import type { OrderStatus, PaymentMethod, PaymentStatus } from '@/lib/types';
import {
  Card,
  Descriptions,
  Divider,
  Select,
  Space,
  Tag,
  Typography,
} from 'antd';

type OrderStatusManagementProps = {
  orderId: string | undefined;
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
};

export default function OrderStatusManagement({
  orderId,
  orderStatus,
  paymentStatus,
  paymentMethod,
}: OrderStatusManagementProps) {
  const { mutate: updateOrder, isPending } = useUpdateOrder();

  const handleStatusChange = (status: OrderStatus) => {
    updateOrder({ id: orderId!, data: { status } });
  };

  const handlePaymentStatusChange = (paymentStatus: PaymentStatus) => {
    updateOrder({ id: orderId!, data: { paymentStatus } });
  };

  return (
    <Card title="Manage Order">
      <Space orientation="vertical">
        <div>
          <Typography.Text>Trạng thái đơn hàng</Typography.Text>
          <Select
            value={orderStatus}
            loading={isPending}
            onChange={handleStatusChange}
            options={[
              { label: 'Pending', value: 'PENDING' },
              { label: 'Confirmed', value: 'CONFIRMED' },
              { label: 'Shipping', value: 'SHIPPING' },
              { label: 'Completed', value: 'COMPLETED' },
              { label: 'Canceled', value: 'CANCELED' },
            ]}
          />
        </div>
        <div>
          <Typography.Text>Payment Status</Typography.Text>
          <Select
            value={paymentStatus}
            loading={isPending}
            onChange={handlePaymentStatusChange}
            options={[
              { label: 'Pending', value: 'PENDING' },
              { label: 'Paid', value: 'PAID' },
            ]}
          />
        </div>
        <Divider />
        <Descriptions column={1}>
          <Descriptions.Item label="Phương thức thanh toán">
            <Tag>{paymentMethodLabels[paymentMethod]}</Tag>
          </Descriptions.Item>
          <Descriptions.Item label="Last Updated">
            {/* {formatDate(order.updatedAt)} */}
          </Descriptions.Item>
        </Descriptions>
      </Space>
    </Card>
  );
}
