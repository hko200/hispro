import { Menu } from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  CalendarOutlined,
  FileTextOutlined,
  SettingOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router-dom';
import './Sidebar.less';

const AppSidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: '仪表板',
    },
    {
      key: '/patients',
      icon: <UserOutlined />,
      label: '患者管理',
    },
    {
      key: '/appointments',
      icon: <CalendarOutlined />,
      label: '预约挂号',
    },
    {
      key: '/records',
      icon: <FileTextOutlined />,
      label: '健康档案',
    },
    {
      key: '/settings',
      icon: <SettingOutlined />,
      label: '系统设置',
    },
  ];

  const handleMenuClick = (e) => {
    navigate(e.key);
  };

  return (
    <div className="app-sidebar">
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        onClick={handleMenuClick}
        items={menuItems}
        className="sidebar-menu"
      />
    </div>
  );
};

export default AppSidebar;
