import { useCreateCategory } from '@/features/categories/hooks';
import { Form, Input, Modal, Select } from 'antd';

type CreateCategoryFormProps = {
  open: boolean;
  onCancel: () => void;
};

export default function CreateCategoryForm({
  open,
  onCancel,
}: CreateCategoryFormProps) {
  const [form] = Form.useForm();
  const { mutate: createCategory, isPending } = useCreateCategory();

  const handleFinish = (values: any) => {
    createCategory(values);
  };

  return (
    <Modal
      title="Thêm danh mục"
      open={open}
      onOk={form.submit}
      onCancel={() => {
        onCancel();
        form.resetFields();
      }}
      confirmLoading={isPending}
    >
      <Form
        form={form}
        layout="vertical"
        style={{ marginTop: 20 }}
        onFinish={handleFinish}
      >
        <Form.Item
          label="Name"
          name="name"
          rules={[{ required: true, message: 'Name is required' }]}
        >
          <Input placeholder="Electronics" />
        </Form.Item>
        <Form.Item
          label="Handle"
          name="handle"
          rules={[{ required: true, message: 'Handle is required' }]}
        >
          <Input placeholder="electronics" />
        </Form.Item>
        <Form.Item label="Parent Category" name="parentId">
          <Select
            allowClear
            placeholder="None (top-level)"
            // options={parentOptions}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
}
