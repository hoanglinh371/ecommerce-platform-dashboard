import { Card, Col, Row, Typography, Space, Progress } from 'antd';
import {
  ShoppingCartOutlined,
  ShoppingOutlined,
  TeamOutlined,
  DollarOutlined,
  RiseOutlined,
} from '@ant-design/icons';
import { formatCompactCurrency } from '@/lib/utils';
import { orderStatusConfig, ORDER_STATUS_COLORS } from '@/lib/constants';
import type { OrderStatus } from '@/lib/types';
import { useDashboardStats } from '@/features/dashboard/hooks';
import RecentOrderTable from '@/features/dashboard/components/recent-order-table';
import LowStockTable from '@/features/dashboard/components/low-stock-table';
import PageLoading from '@/components/ui/page-loading';

const { Title, Text } = Typography;

export default function Dashboard() {
  const { data: stats, isLoading } = useDashboardStats();

  if (isLoading || !stats) {
    return <PageLoading />;
  }

  const { overview, ordersByStatus, recentOrders, lowStockVariants } = stats;

  // ── Stat cards config ──
  const statCards = [
    {
      title: 'Total Revenue',
      value: Number(overview.totalRevenue),
      formatter: formatCompactCurrency,
      suffix: '₫',
      sub: `${formatCompactCurrency(Number(overview.monthlyRevenue))}₫ this month`,
      icon: <DollarOutlined />,
      gradient: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    },
    {
      title: 'Orders',
      value: overview.totalOrders,
      sub: `${overview.monthlyOrders} this month`,
      icon: <ShoppingCartOutlined />,
      gradient: 'linear-gradient(135deg, #10b981, #34d399)',
    },
    {
      title: 'Products',
      value: overview.totalProducts,
      sub: `${overview.publishedProducts} published`,
      icon: <ShoppingOutlined />,
      gradient: 'linear-gradient(135deg, #f59e0b, #fbbf24)',
    },
    {
      title: 'Customers',
      value: overview.totalCustomers,
      icon: <TeamOutlined />,
      gradient: 'linear-gradient(135deg, #ec4899, #f472b6)',
    },
  ];

  // ── Order status breakdown ──
  const totalOrdersForPie = ordersByStatus.reduce((s, i) => s + i.count, 0);

  return (
    <div>
      <Row justify="space-between" align="middle" className="page-header">
        <Col>
          <Title level={4} style={{ margin: 0 }}>
            Dashboard
          </Title>
        </Col>
        <Col>
          <Text className="stat-sub">
            <RiseOutlined style={{ marginRight: 4 }} />
            Auto-refreshes every 60s
          </Text>
        </Col>
      </Row>

      {/* ── Stat Cards ── */}
      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {statCards.map((stat) => (
          <Col xs={24} sm={12} lg={6} key={stat.title}>
            <Card>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                }}
              >
                <div>
                  <Text className="stat-label">{stat.title}</Text>
                  <div
                    className="stat-value gradient-text"
                    style={{ background: stat.gradient }}
                  >
                    {stat.formatter
                      ? `${stat.formatter(stat.value)}${stat.suffix || ''}`
                      : stat.value.toLocaleString('vi-VN')}
                  </div>
                  {stat.sub && <Text className="stat-sub">{stat.sub}</Text>}
                </div>
                <div
                  className="stat-icon-box"
                  style={{ background: stat.gradient }}
                >
                  {stat.icon}
                </div>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[20, 20]} style={{ marginBottom: 24 }}>
        {/* ── Order Status Breakdown ── */}
        <Col xs={24} lg={8}>
          <Card title="Orders by Status">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {(
                [
                  'PENDING',
                  'CONFIRMED',
                  'SHIPPING',
                  'COMPLETED',
                  'CANCELED',
                ] as OrderStatus[]
              ).map((status) => {
                const item = ordersByStatus.find((o) => o.status === status);
                const count = item?.count || 0;
                const pct =
                  totalOrdersForPie > 0
                    ? Math.round((count / totalOrdersForPie) * 100)
                    : 0;
                return (
                  <div key={status}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        marginBottom: 4,
                      }}
                    >
                      <Space size={8}>
                        <div
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: 3,
                            background: ORDER_STATUS_COLORS[status],
                          }}
                        />
                        <Text style={{ fontSize: 13 }}>
                          {orderStatusConfig[status].label}
                        </Text>
                      </Space>
                      <Text className="cell-bold" style={{ fontSize: 13 }}>
                        {count}
                      </Text>
                    </div>
                    <Progress
                      percent={pct}
                      size="small"
                      showInfo={false}
                      strokeColor={ORDER_STATUS_COLORS[status]}
                      trailColor="rgba(255,255,255,0.06)"
                    />
                  </div>
                );
              })}
            </div>
          </Card>
        </Col>

        {/* ── Recent Orders ── */}
        <Col xs={24} lg={16}>
          <RecentOrderTable data={recentOrders} />
        </Col>
      </Row>

      {/* ── Low Stock Alerts ── */}
      {lowStockVariants.length > 0 && <LowStockTable data={lowStockVariants} />}
    </div>
  );
}
