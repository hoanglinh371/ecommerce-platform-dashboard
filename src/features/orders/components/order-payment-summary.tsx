import { formatCurrency } from '@/lib/utils';
import { Card, Typography, Flex, Divider } from 'antd';

type OrderPaymentSummaryProps = {
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
};

export default function OrderPaymentSummary({
  subtotal,
  discount,
  shippingFee,
  total,
}: OrderPaymentSummaryProps) {
  return (
    <Card title="Thanh toán">
      <Flex justify="space-between">
        <Typography.Text>Tạm tính</Typography.Text>
        <Typography.Text>{formatCurrency(subtotal)}</Typography.Text>
      </Flex>
      {discount > 0 && (
        <Flex justify="space-between">
          <Typography.Text>
            Giảm giá
            {/* {voucherUsage && (
              <Tag
                color="purple"
                style={{ marginLeft: 8, fontSize: 11, borderRadius: 4 }}
              >
                {voucherUsage.voucher.code}
              </Tag>
            )} */}
          </Typography.Text>
          <Typography.Text style={{ color: '#f5222d' }}>
            -{formatCurrency(discount)}
          </Typography.Text>
        </Flex>
      )}
      <Flex justify="space-between">
        <Typography.Text>Phí vận chuyển</Typography.Text>
        <Typography.Text>
          {shippingFee > 0 ? formatCurrency(shippingFee) : 'Miễn phí'}
        </Typography.Text>
      </Flex>
      <Divider style={{ margin: '4px 0' }} />
      <Flex justify="space-between">
        <Typography.Text strong>Tổng cộng</Typography.Text>
        <Typography.Text strong>{formatCurrency(total)}</Typography.Text>
      </Flex>
    </Card>
  );
}
