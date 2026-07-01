import { useDeleteCollection } from '@/features/collections/hooks';
import type { CollectionListItem } from '@/features/collections/types';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import {
  Button,
  Card,
  Image,
  Popconfirm,
  Space,
  Table,
  type TableProps,
} from 'antd';
import { useNavigate } from 'react-router';

type CollectionTableProps = {
  data: CollectionListItem[];
  isLoading: boolean;
};

export default function CollectionTable({
  data,
  isLoading,
}: CollectionTableProps) {
  const navigate = useNavigate();
  const { mutate: deleteCollection, isPending } = useDeleteCollection();
  const columns: TableProps<CollectionListItem>['columns'] = [
    {
      title: 'Collection',
      key: 'collection',
      render: (_, record) => (
        <Space>
          <Image
            src={record.thumbnail ?? undefined}
            alt={record.name}
            width={48}
            height={48}
            style={{ borderRadius: 8, objectFit: 'cover' }}
            fallback="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHZpZXdCb3g9IjAgMCA0OCA0OCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDgiIGhlaWdodD0iNDgiIHJ4PSI4IiBmaWxsPSIjMjYyNjI2Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGRvbWluYW50LWJhc2VsaW5lPSJtaWRkbGUiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGZpbGw9IiM2NjYiIGZvbnQtc2l6ZT0iMTIiPk5vPC90ZXh0Pjwvc3ZnPg=="
            preview={false}
          />
          <div>
            <div className="cell-primary">{record.name}</div>
            <div className="cell-secondary">{record.handle}</div>
          </div>
        </Space>
      ),
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      width: 300,
      ellipsis: true,
      render: (desc: string | null) => desc || '—',
    },
    {
      title: 'Products',
      key: 'products',
      width: 100,
      align: 'center',
      render: (_, record) => record._count.products,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 120,
      align: 'center',
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => navigate(`/collections/${record.id}`)}
          />
          <Popconfirm
            title="Delete collection"
            description="Are you sure you want to delete this collection?"
            onConfirm={() => deleteCollection(record.id)}
            okText="Delete"
            okButtonProps={{ danger: true, loading: isPending }}
          >
            <Button type="text" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Card>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={isLoading}
      />
    </Card>
  );
}
