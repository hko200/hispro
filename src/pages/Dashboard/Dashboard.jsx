import { Row, Col, Statistic, Table, List, Tag } from 'antd';
import {
  UserOutlined,
  CalendarOutlined,
  FileTextOutlined,
  ClockCircleOutlined,
} from '@ant-design/icons';
import CustomCard from '../../components/Card/Card';
import './Dashboard.less';

const Dashboard = () => {
  // 统计数据
  const statisticsData = [
    {
      title: '总患者数',
      value: '1,234',
      icon: <UserOutlined />,
      trend: 'up',
      trendValue: '12.5%',
      trendType: 'up',
    },
    {
      title: '今日预约',
      value: '32',
      icon: <CalendarOutlined />,
      trend: 'up',
      trendValue: '5.3%',
      trendType: 'up',
    },
    {
      title: '待办事项',
      value: '15',
      icon: <ClockCircleOutlined />,
      trend: 'down',
      trendValue: '2.1%',
      trendType: 'down',
    },
    {
      title: '健康档案',
      value: '987',
      icon: <FileTextOutlined />,
      trend: 'up',
      trendValue: '8.7%',
      trendType: 'up',
    },
  ];

  // 最近预约数据
  const recentAppointments = [
    {
      key: '1',
      patient: '李小明',
      type: '内科',
      doctor: '张医生',
      time: '09:30',
      status: '待就诊',
    },
    {
      key: '2',
      patient: '王小红',
      type: '儿科',
      doctor: '李医生',
      time: '10:15',
      status: '已就诊',
    },
    {
      key: '3',
      patient: '赵大伟',
      type: '外科',
      doctor: '王医生',
      time: '11:00',
      status: '待就诊',
    },
    {
      key: '4',
      patient: '陈小花',
      type: '妇科',
      doctor: '刘医生',
      time: '14:00',
      status: '已取消',
    },
  ];

  // 表格列配置
  const appointmentColumns = [
    {
      title: '患者姓名',
      dataIndex: 'patient',
      key: 'patient',
    },
    {
      title: '科室',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '医生',
      dataIndex: 'doctor',
      key: 'doctor',
    },
    {
      title: '时间',
      dataIndex: 'time',
      key: 'time',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'default';
        if (status === '待就诊') color = 'blue';
        if (status === '已就诊') color = 'green';
        if (status === '已取消') color = 'red';
        return <Tag color={color}>{status}</Tag>;
      },
    },
  ];

  // 待办事项
  const todoItems = [
    '查看患者李小明的检查报告',
    '回复患者王小红的咨询',
    '准备明天的科室会议',
    '更新医院系统的用药数据库',
    '检查病房设备的维护记录',
  ];

  return (
    <div className="dashboard-page">
      <h2 className="page-title">仪表板</h2>

      {/* 统计数据 */}
      <Row gutter={[16, 16]} className="statistics-row">
        {statisticsData.map((item, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <CustomCard
              title={item.title}
              value={item.value}
              icon={item.icon}
              trend={item.trend}
              trendValue={item.trendValue}
              trendType={item.trendType}
            />
          </Col>
        ))}
      </Row>

      {/* 最近预约和待办事项 */}
      <Row gutter={[16, 16]} className="content-row">
        <Col xs={24} lg={14}>
          <CustomCard title="最近预约" className="appointment-card">
            <Table
              columns={appointmentColumns}
              dataSource={recentAppointments}
              pagination={false}
              bordered={false}
            />
          </CustomCard>
        </Col>

        <Col xs={24} lg={10}>
          <CustomCard title="待办事项" className="todo-card">
            <List
              dataSource={todoItems}
              renderItem={(item, index) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<ClockCircleOutlined className="todo-icon" />}
                    title={
                      <div className="todo-item">
                        <span>{item}</span>
                        <Tag color="blue">待处理</Tag>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </CustomCard>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
