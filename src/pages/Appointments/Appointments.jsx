import { Table, Button, Input, Space, Tag, Modal, Form, Select, DatePicker } from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  CalendarOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import CustomCard from '../../components/Card/Card';
import './Appointments.less';
import { useState } from 'react';

const { Search } = Input;
const { Option } = Select;

const Appointments = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  // 模拟预约数据
  const appointmentsData = [
    {
      key: '1',
      patient: '李小明',
      department: '内科',
      doctor: '张医生',
      date: '2026-05-18',
      time: '09:30',
      status: '已完成',
    },
    {
      key: '2',
      patient: '王小红',
      department: '儿科',
      doctor: '李医生',
      date: '2026-05-18',
      time: '10:15',
      status: '待就诊',
    },
    {
      key: '3',
      patient: '赵大伟',
      department: '外科',
      doctor: '王医生',
      date: '2026-05-18',
      time: '11:00',
      status: '待就诊',
    },
    {
      key: '4',
      patient: '陈小花',
      department: '妇科',
      doctor: '刘医生',
      date: '2026-05-18',
      time: '14:00',
      status: '已取消',
    },
    {
      key: '5',
      patient: '刘建国',
      department: '骨科',
      doctor: '周医生',
      date: '2026-05-19',
      time: '08:45',
      status: '待就诊',
    },
  ];

  // 表格列配置
  const columns = [
    {
      title: '患者姓名',
      dataIndex: 'patient',
      key: 'patient',
    },
    {
      title: '科室',
      dataIndex: 'department',
      key: 'department',
    },
    {
      title: '医生',
      dataIndex: 'doctor',
      key: 'doctor',
    },
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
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
        if (status === '已完成') color = 'green';
        if (status === '已取消') color = 'red';
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: '操作',
      key: 'actions',
      render: () => (
        <Space size="small">
          <Button type="link" size="small" icon={<EyeOutlined />}>
            查看
          </Button>
          <Button type="link" size="small" icon={<EditOutlined />}>
            编辑
          </Button>
          <Button type="link" size="small" danger icon={<DeleteOutlined />}>
            删除
          </Button>
        </Space>
      ),
    },
  ];

  // 显示添加预约模态框
  const showAddModal = () => {
    setIsModalVisible(true);
  };

  // 关闭模态框
  const handleCancel = () => {
    setIsModalVisible(false);
    form.resetFields();
  };

  // 提交表单
  const handleSubmit = (values) => {
    console.log('预约信息:', values);
    setIsModalVisible(false);
    form.resetFields();
  };

  return (
    <div className="appointments-page">
      <h2 className="page-title">预约挂号</h2>

      {/* 搜索和操作栏 */}
      <CustomCard className="search-card">
        <div className="search-bar">
          <Search
            placeholder="搜索患者姓名"
            allowClear
            enterButton={<SearchOutlined />}
            size="middle"
            className="search-input"
          />
          <Select
            placeholder="筛选科室"
            allowClear
            style={{ width: 150 }}
            className="department-filter"
          >
            <Option value="内科">内科</Option>
            <Option value="外科">外科</Option>
            <Option value="儿科">儿科</Option>
            <Option value="妇科">妇科</Option>
            <Option value="骨科">骨科</Option>
          </Select>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={showAddModal}
            className="add-button"
          >
            新增预约
          </Button>
        </div>
      </CustomCard>

      {/* 预约列表 */}
      <CustomCard className="appointments-card">
        <Table
          columns={columns}
          dataSource={appointmentsData}
          pagination={{
            pageSize: 10,
            showTotal: (total) => `共 ${total} 条记录`,
          }}
          bordered={false}
        />
      </CustomCard>

      {/* 添加预约模态框 */}
      <Modal
        title="新增预约"
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        className="add-appointment-modal"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="add-appointment-form"
        >
          <Form.Item
            name="patient"
            label="患者姓名"
            rules={[{ required: true, message: '请输入患者姓名' }]}
          >
            <Input placeholder="请输入患者姓名" />
          </Form.Item>

          <Form.Item
            name="department"
            label="科室"
            rules={[{ required: true, message: '请选择科室' }]}
          >
            <Select placeholder="请选择科室">
              <Option value="内科">内科</Option>
              <Option value="外科">外科</Option>
              <Option value="儿科">儿科</Option>
              <Option value="妇科">妇科</Option>
              <Option value="骨科">骨科</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="doctor"
            label="医生"
            rules={[{ required: true, message: '请选择医生' }]}
          >
            <Select placeholder="请选择医生">
              <Option value="张医生">张医生</Option>
              <Option value="李医生">李医生</Option>
              <Option value="王医生">王医生</Option>
              <Option value="刘医生">刘医生</Option>
              <Option value="周医生">周医生</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="date"
            label="日期"
            rules={[{ required: true, message: '请选择预约日期' }]}
          >
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item
            name="time"
            label="时间"
            rules={[{ required: true, message: '请选择预约时间' }]}
          >
            <Select placeholder="请选择时间">
              <Option value="08:30">08:30</Option>
              <Option value="09:00">09:00</Option>
              <Option value="09:30">09:30</Option>
              <Option value="10:00">10:00</Option>
              <Option value="10:30">10:30</Option>
              <Option value="11:00">11:00</Option>
              <Option value="14:00">14:00</Option>
              <Option value="14:30">14:30</Option>
              <Option value="15:00">15:00</Option>
              <Option value="15:30">15:30</Option>
              <Option value="16:00">16:00</Option>
            </Select>
          </Form.Item>

          <Form.Item className="form-actions">
            <Button onClick={handleCancel} className="cancel-button">
              取消
            </Button>
            <Button type="primary" htmlType="submit" className="submit-button">
              确认预约
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Appointments;
