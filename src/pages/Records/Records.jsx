import { Table, Button, Input, Space, Tag, Modal, Form, Select, Upload, Divider } from 'antd';
import {
  SearchOutlined,
  FileTextOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  UploadOutlined,
} from '@ant-design/icons';
import CustomCard from '../../components/Card/Card';
import './Records.less';
import { useState } from 'react';

const { Search } = Input;
const { Option } = Select;

const Records = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  // 模拟健康档案数据
  const recordsData = [
    {
      key: '1',
      patient: '李小明',
      type: '检查报告',
      doctor: '张医生',
      date: '2026-05-15',
      status: '已归档',
    },
    {
      key: '2',
      patient: '王小红',
      type: '病历记录',
      doctor: '李医生',
      date: '2026-05-16',
      status: '已归档',
    },
    {
      key: '3',
      patient: '赵大伟',
      type: '检查报告',
      doctor: '王医生',
      date: '2026-05-17',
      status: '待审核',
    },
    {
      key: '4',
      patient: '陈小花',
      type: '用药记录',
      doctor: '刘医生',
      date: '2026-05-17',
      status: '已归档',
    },
    {
      key: '5',
      patient: '刘建国',
      type: '检查报告',
      doctor: '周医生',
      date: '2026-05-18',
      status: '已归档',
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
      title: '档案类型',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '医生',
      dataIndex: 'doctor',
      key: 'doctor',
    },
    {
      title: '创建日期',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'default';
        if (status === '待审核') color = 'blue';
        if (status === '已归档') color = 'green';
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

  // 显示添加档案模态框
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
    console.log('档案信息:', values);
    setIsModalVisible(false);
    form.resetFields();
  };

  return (
    <div className="records-page">
      <h2 className="page-title">健康档案</h2>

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
            placeholder="筛选档案类型"
            allowClear
            style={{ width: 150 }}
            className="type-filter"
          >
            <Option value="检查报告">检查报告</Option>
            <Option value="病历记录">病历记录</Option>
            <Option value="用药记录">用药记录</Option>
            <Option value="过敏史">过敏史</Option>
          </Select>
          <Button
            type="primary"
            icon={<FileTextOutlined />}
            onClick={showAddModal}
            className="add-button"
          >
            新增档案
          </Button>
        </div>
      </CustomCard>

      {/* 档案列表 */}
      <CustomCard className="records-card">
        <Table
          columns={columns}
          dataSource={recordsData}
          pagination={{
            pageSize: 10,
            showTotal: (total) => `共 ${total} 条记录`,
          }}
          bordered={false}
        />
      </CustomCard>

      {/* 添加档案模态框 */}
      <Modal
        title="新增健康档案"
        open={isModalVisible}
        onCancel={handleCancel}
        footer={null}
        width={600}
        className="add-record-modal"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          className="add-record-form"
        >
          <Form.Item
            name="patient"
            label="患者姓名"
            rules={[{ required: true, message: '请输入患者姓名' }]}
          >
            <Input placeholder="请输入患者姓名" />
          </Form.Item>

          <Form.Item
            name="type"
            label="档案类型"
            rules={[{ required: true, message: '请选择档案类型' }]}
          >
            <Select placeholder="请选择档案类型">
              <Option value="检查报告">检查报告</Option>
              <Option value="病历记录">病历记录</Option>
              <Option value="用药记录">用药记录</Option>
              <Option value="过敏史">过敏史</Option>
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

          <Divider orientation="left">档案内容</Divider>

          <Form.Item name="content" label="主要内容">
            <Form.Item name="diagnosis" label="诊断结果" noStyle>
              <Input.TextArea
                rows={3}
                placeholder="请输入诊断结果"
                className="content-input"
              />
            </Form.Item>

            <Form.Item name="treatment" label="治疗方案" noStyle>
              <Input.TextArea
                rows={3}
                placeholder="请输入治疗方案"
                className="content-input"
              />
            </Form.Item>

            <Form.Item name="medication" label="用药信息" noStyle>
              <Input.TextArea
                rows={3}
                placeholder="请输入用药信息"
                className="content-input"
              />
            </Form.Item>
          </Form.Item>

          <Divider orientation="left">附件上传</Divider>

          <Form.Item name="attachments" label="上传文件">
            <Upload.Dragger name="files" multiple>
              <p className="ant-upload-drag-icon">
                <UploadOutlined />
              </p>
              <p className="ant-upload-text">点击或拖拽文件到此处上传</p>
              <p className="ant-upload-hint">
                支持 .pdf, .doc, .docx, .jpg, .png 格式文件，单文件不超过 10MB
              </p>
            </Upload.Dragger>
          </Form.Item>

          <Form.Item className="form-actions">
            <Button onClick={handleCancel} className="cancel-button">
              取消
            </Button>
            <Button type="primary" htmlType="submit" className="submit-button">
              保存档案
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Records;
