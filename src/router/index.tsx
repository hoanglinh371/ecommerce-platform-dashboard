import { createBrowserRouter } from 'react-router';

import AuthGuard from '@/components/layouts/auth-guard';
import MainLayout from '@/components/layouts/main-layout';
import ProductCreate from '@/features/products/pages/product-create';
import ProductList from '@/features/products/pages/product-list';
import ProductDetail from '@/features/products/pages/product-detail';
import CategoryList from '@/features/categories/pages/category-list';
import CategoryDetail from '@/features/categories/pages/category-detail';
import Login from '@/features/auth/pages/login';
import OrderList from '@/features/orders/pages/order-list';
import OrderDetail from '@/features/orders/pages/order-detail';
import CollectionList from '@/features/collections/pages/collection-list';
import CollectionDetail from '@/features/collections/pages/collection-detail';
import VoucherList from '@/features/vouchers/pages/voucher-list';
import VoucherDetail from '@/features/vouchers/pages/voucher-detail';
import CustomerList from '@/features/customers/pages/customer-list';
import CustomerDetail from '@/features/customers/pages/customer-detail';
import DashboardPage from '@/features/dashboard/pages';

export const router = createBrowserRouter([
  {
    path: 'login',
    element: <Login />,
  },
  {
    element: <AuthGuard />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          {
            path: 'products',
            children: [
              {
                index: true,
                element: <ProductList />,
              },
              {
                path: ':productId',
                element: <ProductDetail />,
              },
              {
                path: 'create',
                element: <ProductCreate />,
              },
            ],
          },
          {
            path: 'categories',
            children: [
              {
                index: true,
                element: <CategoryList />,
              },
              {
                path: ':categoryId',
                element: <CategoryDetail />,
              },
            ],
          },
          {
            path: 'orders',
            children: [
              {
                index: true,
                element: <OrderList />,
              },
              {
                path: ':orderId',
                element: <OrderDetail />,
              },
            ],
          },
          {
            path: 'collections',
            children: [
              {
                index: true,
                element: <CollectionList />,
              },
              {
                path: ':collectionId',
                element: <CollectionDetail />,
              },
            ],
          },
          {
            path: 'vouchers',
            children: [
              {
                index: true,
                element: <VoucherList />,
              },
              {
                path: ':voucherId',
                element: <VoucherDetail />,
              },
            ],
          },
          {
            path: 'customers',
            children: [
              {
                index: true,
                element: <CustomerList />,
              },
              {
                path: ':customerId',
                element: <CustomerDetail />,
              },
            ],
          },
        ],
      },
    ],
  },
]);
