import { Table, Button, Input, Space, Tag, Modal, Form, Select } from 'antd';
import {
  PlusOutlined,
  SearchOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
} from '@ant-design/icons';
import CustomCard from '../../components/Card/Card';
import './Patients.less';

const { Search } = Input;
const { Option } = Select;

const Patients = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  // 模拟患者数据
  const patientsData = [
    {
      key: '1',
      name: '李小明',
      age: 25,
      gender: '男',
      phone: '13800138001',
      department: '内科',
      doctor: '张医生',
      status: '已就诊',
    },
    {
      key: '2',
      name: '王小红',
      age: 32,
      gender: '女',
      phone: '13800138002',
      department: '儿科',
      doctor: '李医生',
      status: '待就诊',
    },
    {
      key: '3',
      name: '赵大伟',
      age: 45,
      gender: '男',
      phone: '13800138003',
      department: '外科',
      doctor: '王医生',
      status: '已就诊',
    },
    {
      key: '4',
      name: '陈小花',
      age: 28,
      gender: '女',
      phone: '13800138004',
      department: '妇科',
      doctor: '刘医生',
      status: '已取消',
    },
    {
      key: '5',
      name: '刘建国',
      age: 56,
      gender: '男',
      phone: '13800138005',
      department: '骨科',
      doctor: '周医生',
      status: '待就诊',
    },
  ];

  // 表格列配置
  const columns = [
    {
      title: '姓名',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '年龄',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: '性别',
      dataIndex: 'gender',
      key: 'gender',
    },
    {
      title: '电话',
      dataIndex: 'phone',
      key: 'phone',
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

  // 显示添加患者模态框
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
    console.log('患者信息:', values);
    setIsModalVisible(false);
    form.resetFields();
  };

  return (
    <div className="patients-page">
      <h2 className="page-title">患者管理</h2>

      {/* 搜索和操作栏 */}
      <CustomCard className="search-card">
        <div className="search-bar">
          <Search
            placeholder="搜索患者姓名、电话"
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
            添加患者
          </Button>
        </div>
      </CustomCard>

      {/* 患者列表 */}
      <CustomCard className="patients-card">
        <Table
          columns={columns}
          dataSource={patientsData}
          pagination={{
            pageSize: 10,
            showTotal: (total) => `共 ${total} 条记录`,
          }}
          bordered={false}
        />
      </CustomCard>

      {/* 添加患者模态框 */}
      <Modal
        title="添加新患者"
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        className="add-patient-modal"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="add-patient-form"
        >
          <Form.Item
            name="name"
            label="姓名"
            rules={[{ required: true, message: '请输入患者姓名' }]}
          >
            <Input placeholder="请输入患者姓名" />
          </Form.Item>

          <Form.Item
            name="age"
            label="年龄"
            rules={[{ required: true, message: '请输入患者年龄' }]}
          >
            <Input type="number" placeholder="请输入患者年龄" />
          </Form.Item>

          <Form.Item
            name="gender"
            label="性别"
            rules={[{ required: true, message: '请选择患者性别' }]}
          >
            <Select placeholder="请选择患者性别">
              <Option value="男">男</Option>
              <Option value="女">女</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="phone"
            label="电话"
            rules={[
              { required: true, message: '请输入患者电话' },
              { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' },
            ]}
          >
            <Input placeholder="请输入患者电话" />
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

          <Form.Item className="form-actions">
            <Button onClick={handleCancel} className="cancel-button">
              取消
            </Button>
            <Button type="primary" htmlType="submit" className="submit-button">
              确认添加
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Patients;
