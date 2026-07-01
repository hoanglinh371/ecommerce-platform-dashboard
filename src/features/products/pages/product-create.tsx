import { useNavigate } from 'react-router';
import React from 'react';
import {
  Button,
  Card,
  Col,
  Form,
  Input,
  InputNumber,
  Row,
  Select,
  Space,
  Typography,
  Divider,
  Table,
  Checkbox,
  Alert,
  Empty,
} from 'antd';
import {
  ArrowLeftOutlined,
  MinusCircleOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { useCreateProduct, useCategories, useCollections } from '../hooks';
import type { CreateProductData } from '../types';

interface GeneratedVariant {
  key: string;
  optionValues: string[];
  selected: boolean;
  sku?: string;
  price?: number;
  stock?: number;
}

export default function ProductCreate() {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [variants, setVariants] = React.useState<GeneratedVariant[]>([]);
  const { data: categories = [] } = useCategories();
  const { data: collections = [] } = useCollections();
  const { mutate: create, isPending: isCreating } = useCreateProduct();

  // Real-time update variants khi options thay đổi
  const updateVariants = () => {
    const options = form.getFieldValue('options') || [];

    if (!options || options.length === 0) {
      setVariants([]);
      form.setFieldValue('variants', []);
      return;
    }

    // Lọc những option có name và values
    const validOptions = options
      .filter((o: any) => o?.name)
      .map((o: any) => ({
        name: o.name,
        values: Array.isArray(o.values)
          ? o.values
              .map((v: any) => (typeof v === 'object' ? v.value : v))
              .filter(Boolean)
          : [],
      }))
      .filter((o: any) => o.values.length > 0);

    if (validOptions.length === 0) {
      setVariants([]);
      form.setFieldValue('variants', []);
      return;
    }

    // Cartesian product - tạo tất cả combinations
    const combinations: string[][] = [];

    const generateCombinations = (
      optionIndex: number,
      currentCombination: string[],
    ) => {
      if (optionIndex === validOptions.length) {
        combinations.push([...currentCombination]);
        return;
      }

      const values = validOptions[optionIndex].values;
      for (const value of values) {
        currentCombination.push(value);
        generateCombinations(optionIndex + 1, currentCombination);
        currentCombination.pop();
      }
    };

    generateCombinations(0, []);

    // Tạo variants mới với giữ lại dữ liệu cũ
    const newVariants = combinations.map((combo) => {
      const key = `variant-${combo.join('-').toLowerCase()}`;
      const existing = variants.find((v) => v.key === key);

      return {
        key,
        optionValues: combo,
        selected: true,
        sku: existing?.sku,
        price: existing?.price,
        stock: existing?.stock,
      };
    });

    setVariants(newVariants);
    form.setFieldValue('variants', newVariants);
  };

  // Update selected status
  const handleVariantSelect = (key: string, selected: boolean) => {
    const updated = variants.map((v) =>
      v.key === key ? { ...v, selected } : v,
    );
    setVariants(updated);
    form.setFieldValue('variants', updated);
  };

  // Update variant fields
  const handleVariantChange = (
    key: string,
    field: 'sku' | 'price' | 'stock',
    value: any,
  ) => {
    const updated = variants.map((v) =>
      v.key === key ? { ...v, [field]: value } : v,
    );
    setVariants(updated);
    form.setFieldValue('variants', updated);
  };

  // Select/Deselect all
  const handleSelectAll = (checked: boolean) => {
    const updated = variants.map((v) => ({
      ...v,
      selected: checked,
    }));
    setVariants(updated);
    form.setFieldValue('variants', updated);
  };

  const selectedCount = variants.filter((v) => v.selected).length;

  const handleFinish = (values: any) => {
    const payload: CreateProductData = {
      ...values,
      options: values.options?.map((o: any) => ({
        name: o.name,
        values: o.values?.map((v: string) => ({ value: v })) || [],
      })),
      variants: values.variants
        ?.filter((v: GeneratedVariant) => v.selected)
        .map((v: GeneratedVariant) => ({
          sku: v.sku,
          price: v.price,
          stock: v.stock,
          optionValues: v.optionValues?.map((val: string) => ({ value: val })),
        })),
    };
    create(payload, { onSuccess: () => navigate('/products') });
  };

  const variantTableColumns = [
    {
      title: (
        <Checkbox
          indeterminate={selectedCount > 0 && selectedCount < variants.length}
          checked={selectedCount === variants.length && variants.length > 0}
          onChange={(e) => handleSelectAll(e.target.checked)}
        />
      ),
      key: 'selected',
      width: 50,
      render: (_: any, record: GeneratedVariant) => (
        <Checkbox
          checked={record.selected}
          onChange={(e) => handleVariantSelect(record.key, e.target.checked)}
        />
      ),
    },
    {
      title: 'Option Values',
      key: 'optionValues',
      render: (_: any, record: GeneratedVariant) => (
        <span style={{ fontFamily: 'monospace', fontSize: '12px' }}>
          {record.optionValues.join(' / ')}
        </span>
      ),
    },
    {
      title: 'SKU',
      key: 'sku',
      width: 140,
      render: (_: any, record: GeneratedVariant) => (
        <Input
          size="small"
          placeholder="SKU-001"
          value={record.sku}
          onChange={(e) =>
            handleVariantChange(record.key, 'sku', e.target.value)
          }
        />
      ),
    },
    {
      title: 'Price',
      key: 'price',
      width: 130,
      render: (_: any, record: GeneratedVariant) => (
        <InputNumber
          size="small"
          min={0}
          style={{ width: '100%' }}
          placeholder="0"
          value={record.price}
          onChange={(value) => handleVariantChange(record.key, 'price', value)}
        />
      ),
    },
    {
      title: 'Stock',
      key: 'stock',
      width: 130,
      render: (_: any, record: GeneratedVariant) => (
        <InputNumber
          size="small"
          min={0}
          style={{ width: '100%' }}
          placeholder="0"
          value={record.stock}
          onChange={(value) => handleVariantChange(record.key, 'stock', value)}
        />
      ),
    },
  ];

  return (
    <div>
      <Space className="page-header">
        <Button
          type="text"
          icon={<ArrowLeftOutlined />}
          onClick={() => navigate('/products')}
        />
        <Typography.Title level={4} style={{ margin: 0 }}>
          Tạo sản phẩm mới
        </Typography.Title>
      </Space>

      <Form
        form={form}
        layout="vertical"
        onFinish={handleFinish}
        onFieldsChange={() => updateVariants()}
        initialValues={{ status: 'DRAFT' }}
        requiredMark={false}
      >
        <Row gutter={24}>
          {/* Left column — main info */}
          <Col xs={24} lg={16}>
            <Card title="General Information" style={{ marginBottom: 24 }}>
              <Form.Item
                label="Name"
                name="name"
                rules={[
                  { required: true, message: 'Product name is required' },
                ]}
              >
                <Input placeholder="Premium T-Shirt" />
              </Form.Item>

              <Form.Item
                label="Handle"
                name="handle"
                rules={[{ required: true, message: 'Handle is required' }]}
              >
                <Input placeholder="premium-t-shirt" />
              </Form.Item>

              <Form.Item label="Description" name="description">
                <Input.TextArea rows={4} placeholder="Product description..." />
              </Form.Item>
            </Card>

            {/* Options */}
            <Card title="Options" style={{ marginBottom: 24 }}>
              <Form.List name="options">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }) => (
                      <div key={key} style={{ marginBottom: 16 }}>
                        <Row gutter={12} align="middle">
                          <Col flex="200px">
                            <Form.Item
                              {...restField}
                              name={[name, 'name']}
                              label={name === 0 ? 'Option Name' : undefined}
                              rules={[{ required: true, message: 'Required' }]}
                              style={{ marginBottom: 0 }}
                            >
                              <Input placeholder="e.g. Color, Size" />
                            </Form.Item>
                          </Col>
                          <Col flex="auto">
                            <Form.Item
                              {...restField}
                              name={[name, 'values']}
                              label={name === 0 ? 'Values' : undefined}
                              rules={[{ required: true, message: 'Required' }]}
                              style={{ marginBottom: 0 }}
                            >
                              <Select
                                mode="tags"
                                placeholder="Type and press Enter"
                                style={{ width: '100%' }}
                              />
                            </Form.Item>
                          </Col>
                          <Col>
                            <MinusCircleOutlined
                              onClick={() => remove(name)}
                              className="remove-icon"
                              style={{
                                marginTop: name === 0 ? 30 : 0,
                              }}
                            />
                          </Col>
                        </Row>
                      </div>
                    ))}
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                    >
                      Add Option
                    </Button>
                  </>
                )}
              </Form.List>
            </Card>

            {/* Variants - Auto Generated */}
            <Card
              title="Variants"
              style={{ marginBottom: 24 }}
              extra={
                variants.length > 0 && (
                  <span style={{ fontSize: '12px', color: '#666' }}>
                    {selectedCount} of {variants.length} selected
                  </span>
                )
              }
            >
              {variants.length === 0 ? (
                <Empty
                  description="Thêm Options trước để auto-generate Variants"
                  style={{ margin: '40px 0' }}
                />
              ) : (
                <>
                  <Alert
                    message="Variants được tự động generate từ Options. Chọn những variant cần tạo và nhập SKU, Price, Stock."
                    type="info"
                    style={{ marginBottom: 16 }}
                    showIcon
                  />
                  <Table
                    columns={variantTableColumns}
                    dataSource={variants}
                    pagination={false}
                    size="small"
                    scroll={{ x: 600 }}
                    rowKey="key"
                    style={{ overflow: 'auto' }}
                  />
                </>
              )}
            </Card>

            {/* Images */}
            <Card title="Images" style={{ marginBottom: 24 }}>
              <Form.List name="images">
                {(fields, { add, remove }) => (
                  <>
                    {fields.map(({ key, name, ...restField }) => (
                      <Row
                        key={key}
                        gutter={12}
                        align="middle"
                        style={{ marginBottom: 12 }}
                      >
                        <Col flex="auto">
                          <Form.Item
                            {...restField}
                            name={[name, 'url']}
                            rules={[
                              { required: true, message: 'URL required' },
                            ]}
                            style={{ marginBottom: 0 }}
                          >
                            <Input placeholder="https://example.com/image.jpg" />
                          </Form.Item>
                        </Col>
                        <Col flex="200px">
                          <Form.Item
                            {...restField}
                            name={[name, 'alt']}
                            style={{ marginBottom: 0 }}
                          >
                            <Input placeholder="Alt text" />
                          </Form.Item>
                        </Col>
                        <Col>
                          <MinusCircleOutlined
                            onClick={() => remove(name)}
                            className="remove-icon"
                          />
                        </Col>
                      </Row>
                    ))}
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<PlusOutlined />}
                    >
                      Add Image
                    </Button>
                  </>
                )}
              </Form.List>
            </Card>
          </Col>

          {/* Right column — sidebar */}
          <Col xs={24} lg={8}>
            <Card title="Status & Pricing" style={{ marginBottom: 24 }}>
              <Form.Item label="Status" name="status">
                <Select
                  options={[
                    { label: 'Draft', value: 'DRAFT' },
                    { label: 'Published', value: 'PUBLISHED' },
                    { label: 'Archived', value: 'ARCHIVED' },
                  ]}
                />
              </Form.Item>

              <Form.Item
                label="Base Price"
                name="basePrice"
                rules={[{ required: true, message: 'Price is required' }]}
              >
                <InputNumber
                  min={0}
                  style={{ width: '100%' }}
                  placeholder="250000"
                  formatter={(value) =>
                    `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
                  }
                  parser={(value) => value?.replace(/,/g, '') as any}
                />
              </Form.Item>

              <Form.Item label="Thumbnail URL" name="thumbnail">
                <Input placeholder="https://example.com/thumb.jpg" />
              </Form.Item>
            </Card>

            <Card title="Organization" style={{ marginBottom: 24 }}>
              <Form.Item label="Collection" name="collectionId">
                <Select
                  allowClear
                  placeholder="Select collection"
                  options={collections.map((c) => ({
                    label: c.name,
                    value: c.id,
                  }))}
                />
              </Form.Item>

              <Form.Item label="Categories" name="categoryIds">
                <Select
                  mode="multiple"
                  allowClear
                  placeholder="Select categories"
                  options={categories.map((c) => ({
                    label: c.name,
                    value: c.id,
                  }))}
                />
              </Form.Item>

              <Form.Item label="Tags" name="tags">
                <Select
                  mode="tags"
                  placeholder="Type and press Enter"
                  style={{ width: '100%' }}
                />
              </Form.Item>
            </Card>

            <Card>
              <Space style={{ width: '100%' }} direction="vertical">
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isCreating}
                  block
                  size="large"
                  className="btn-gradient"
                >
                  Tạo sản phẩm
                </Button>
                <Button
                  block
                  size="large"
                  onClick={() => navigate('/products')}
                >
                  Cancel
                </Button>
              </Space>
            </Card>
          </Col>
        </Row>
      </Form>
    </div>
  );
}
