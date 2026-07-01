import {
  Card,
  Descriptions,
  Space,
  Typography,
  type DescriptionsProps,
} from 'antd';

type OrderCustomerInfoProps = {
  name: string;
  email: string;
  phone: string;
  address: Record<string, string>;
  note?: string;
};

export default function OrderCustomerInfo({
  name,
  email,
  phone,
  address,
  note,
}: OrderCustomerInfoProps) {
  const items: DescriptionsProps['items'] = [
    {
      label: 'Họ và tên',
      children: name,
    },
    {
      label: 'Email',
      children: email,
    },
    {
      label: 'Số điện thoại',
      children: phone,
    },
    {
      label: 'Địa chỉ',
      children: (
        <Space vertical>
          <Typography.Text>{address.city}</Typography.Text>
          <Typography.Text>{address.ward}</Typography.Text>
          <Typography.Text>{address.district}</Typography.Text>
          <Typography.Text>{address.line}</Typography.Text>
        </Space>
      ),
    },
    {
      label: 'Ghi chú',
      children: note,
    },
  ];

  return (
    <Card title="Thông tin giao hàng">
      <Descriptions bordered column={1} items={items} />
    </Card>
  );
}
