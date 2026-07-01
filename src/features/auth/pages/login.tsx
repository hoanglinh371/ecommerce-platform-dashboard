import { useLogin } from '@/features/auth/hooks';
import { useAuthStore } from '@/store/use-auth-store';
import { LockOutlined, MailOutlined, ShopOutlined } from '@ant-design/icons';
import { Button, Card, Form, Input, Typography } from 'antd';
import { Navigate } from 'react-router';

export default function Login() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const { mutate: login, isPending } = useLogin();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="login-container">
      <Card>
        <div>
          <div>
            <ShopOutlined />
          </div>
          <Typography.Title level={3}>Admin Panel</Typography.Title>
          <Typography.Text>Sign in to manage your store</Typography.Text>
        </div>

        <Form
          layout="vertical"
          onFinish={(values) => login(values)}
          autoComplete="off"
        >
          <Form.Item
            name="email"
            rules={[
              { required: true, message: 'Please enter your email' },
              { type: 'email', message: 'Please enter a valid email' },
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="Email address" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: 'Please enter your password' }]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" loading={isPending} block>
              Sign In
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
