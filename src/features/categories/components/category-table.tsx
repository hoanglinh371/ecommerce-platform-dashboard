import CreateCategoryForm from '@/features/categories/components/create-category-form';
import { useDeleteCategory } from '@/features/categories/hooks';
import type { CategoryListItem } from '@/features/categories/types';
import { useBoolean } from '@/hooks/use-boolean';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Card, Popconfirm, Space, Table, type TableProps } from 'antd';
import { useNavigate } from 'react-router';

type CategoryTableProps = {
  data: CategoryListItem[];
  isLoading: boolean;
};

export default function CategoryTable({ data, isLoading }: CategoryTableProps) {
  const navigate = useNavigate();
  const { value, setTrue, setFalse } = useBoolean();
  const { mutate: deleteCategory, isPending } = useDeleteCategory();

  const columns: TableProps<CategoryListItem>['columns'] = [
    {
      title: 'Name',
      dataIndex: 'name',
      render: (name: string, record) => (
        <div>
          <div className="cell-primary">{name}</div>
          <div className="cell-secondary">{record.handle}</div>
        </div>
      ),
    },
    {
      title: 'Parent',
      render: (_, record) => record.parent?.name || '—',
    },
    {
      title: 'Children',
      render: (_, record) => record._count.children,
    },
    {
      title: 'Products',
      render: (_, record) => record._count.products,
    },
    {
      align: 'right',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => navigate(`/categories/${record.id}`)}
          />
          <Popconfirm
            title="Delete category"
            description="This will also affect child categories. Continue?"
            onConfirm={() => deleteCategory(record.id)}
            okText="Delete"
            okButtonProps={{ danger: true, loading: isPending }}
          >
            <Button type="link" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card title="Categories" extra={<Button onClick={setTrue}>Thêm</Button>}>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={isLoading}
      />
      <CreateCategoryForm open={value} onCancel={setFalse} />
    </Card>
  );
}
