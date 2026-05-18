import { theme } from 'antd';

// 蓝白渐变主题配置
const customTheme = {
  algorithm: theme.defaultAlgorithm,
  token: {
    colorPrimary: '#1890ff',
    borderRadius: 6,
    fontSize: 14,
  },
  components: {
    Layout: {
      headerBg: '#ffffff',
      bodyBg: '#f0f5ff',
    },
    Menu: {
      itemBg: '#ffffff',
      itemHoverBg: '#e6f7ff',
      itemActiveBg: '#bae7ff',
      itemSelectedBg: '#91d5ff',
    },
    Button: {
      borderRadius: 6,
      controlHeight: 32,
    },
    Input: {
      borderRadius: 6,
      controlHeight: 32,
    },
    Table: {
      borderRadius: 6,
    },
    Card: {
      borderRadius: 8,
    },
    Modal: {
      borderRadius: 8,
    },
  },
};

export default customTheme;
