import { Layout, Typography, Space, Avatar, Badge } from 'antd';
import { UserOutlined, BellOutlined, MessageOutlined } from '@ant-design/icons';
import './Header.less';

const { Header } = Layout;
const { Text } = Typography;

const AppHeader = () => {
  return (
    <Header className="app-header">
      <div className="header-left">
        <div className="logo">
          <div className="logo-icon">🏥</div>
          <Text strong className="logo-text">医疗管理系统</Text>
        </div>
      </div>

      <div className="header-right">
        <Space size="middle">
          <Badge count={3} offset={[5, 0]}>
            <MessageOutlined className="header-icon" />
          </Badge>
          <Badge count={5} offset={[5, 0]}>
            <BellOutlined className="header-icon" />
          </Badge>
          <div className="user-info">
            <Avatar icon={<UserOutlined />} />
            <Text className="user-name">张医生</Text>
          </div>
        </Space>
      </div>
    </Header>
  );
};

export default AppHeader;
