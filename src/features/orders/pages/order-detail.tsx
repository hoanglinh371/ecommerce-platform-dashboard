import { useParams } from 'react-router';
import {
  Card,
  Col,
  Flex,
  Row,
  Space,
  Steps,
  Tag,
  Typography,
} from 'antd';
import { useOrder } from '../hooks';
import type { OrderStatus } from '@/lib/types';
import OrderItemTable from '@/features/orders/components/order-item-table';
import OrderStatusManagement from '@/features/orders/components/order-status-management';
import { orderStatusConfig } from '@/lib/constants';
import OrderCustomerInfo from '@/features/orders/components/order-customer-info';
import OrderPaymentSummary from '@/features/orders/components/order-payment-summary';
import BackButton from '@/components/ui/back-button';
import PageLoading from '@/components/ui/page-loading';

const ORDER_STEPS: OrderStatus[] = [
  'PENDING',
  'CONFIRMED',
  'SHIPPING',
  'COMPLETED',
];

function getStepIndex(status: OrderStatus): number {
  const idx = ORDER_STEPS.indexOf(status);
  return idx >= 0 ? idx : -1;
}

export default function OrderDetail() {
  const { orderId } = useParams();
  const { data, isLoading } = useOrder(orderId);

  if (isLoading || !data) {
    return <PageLoading />;
  }

  const order = data.data;

  const isCanceled = order.status === 'CANCELED';

  return (
    <div>
      {/* Header */}
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Space>
            <BackButton />
            <Typography.Title level={4} style={{ margin: 0 }}>
              {order.code}
            </Typography.Title>
            <Tag color={orderStatusConfig[order.status].color}>
              {orderStatusConfig[order.status].label}
            </Tag>
          </Space>
          <Typography.Text className="cell-secondary">
            Thoi gian tao
          </Typography.Text>
        </Col>

        <Col span={24}>
          {/* Order Progress */}
          {!isCanceled && (
            <Card>
              <Steps
                current={getStepIndex(order.status)}
                items={ORDER_STEPS.map((step) => ({
                  title: orderStatusConfig[step].label,
                }))}
              />
            </Card>
          )}
        </Col>

        <Col span={16}>
          <Flex vertical gap={16}>
            <OrderItemTable data={order.items} />
            <OrderPaymentSummary
              subtotal={order.subtotal}
              discount={order.discount}
              shippingFee={order.shippingFee}
              total={order.total}
            />
          </Flex>
        </Col>

        <Col span={8}>
          <Flex vertical gap={16}>
            <OrderCustomerInfo
              name={order.name}
              email={order.email}
              phone={order.phone}
              address={order.address}
              note={order.note}
            />
            <OrderStatusManagement
              orderId={orderId}
              orderStatus={order.status}
              paymentStatus={order.paymentStatus}
              paymentMethod={order.paymentMethod}
            />
          </Flex>
        </Col>
      </Row>
    </div>
  );
}
