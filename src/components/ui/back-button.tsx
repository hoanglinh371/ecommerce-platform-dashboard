import { ArrowLeftOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { useNavigate } from 'react-router';

type BackButtonProps = {
  // TODO: define props
};

export default function BackButton(props: BackButtonProps) {
  const navigate = useNavigate();

  return (
    <Button
      type="link"
      icon={<ArrowLeftOutlined />}
      onClick={() => navigate(-1)}
    >
      Quay lại
    </Button>
  );
}
