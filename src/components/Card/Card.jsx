import { Card as AntCard, Typography, Space } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import './Card.less';

const { Title, Text } = Typography;

const CustomCard = ({
  title,
  value,
  icon,
  trend,
  trendValue,
  trendType,
  children,
  className,
}) => {
  return (
    <AntCard className={`custom-card ${className || ''}`} bordered={false}>
      <div className="card-header">
        <div className="card-info">
          <Text className="card-title">{title}</Text>
          <Title level={2} className="card-value">
            {value}
          </Title>
          {trend !== undefined && (
            <Space className="card-trend">
              {trendType === 'up' ? (
                <ArrowUpOutlined className="trend-up" />
              ) : (
                <ArrowDownOutlined className="trend-down" />
              )}
              <Text className={`trend-value trend-${trendType}`}>{trendValue}</Text>
            </Space>
          )}
        </div>
        <div className="card-icon">{icon}</div>
      </div>
      {children}
    </AntCard>
  );
};

export default CustomCard;
