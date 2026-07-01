import { Spin } from 'antd';

export default function PageLoading() {
  return (
    <div className="center-spinner">
      <Spin size="large" />
    </div>
  );
}
