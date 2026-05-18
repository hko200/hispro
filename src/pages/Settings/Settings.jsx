import { Card, Form, Input, Select, Switch, Button, Space, Divider } from 'antd';
import {
  UserOutlined,
  LockOutlined,
  BellOutlined,
  MailOutlined,
  NotificationOutlined,
} from '@ant-design/icons';
import './Settings.less';

const { Option } = Select;

const Settings = () => {
  const [form] = Form.useForm();

  // 表单初始值
  const initialValues = {
    username: '张医生',
    realName: '张小明',
    email: 'zhangdoctor@hospital.com',
    phone: '13800138000',
    department: '内科',
    position: '主治医师',
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    updatePassword: false,
  };

  // 保存设置
  const handleSubmit = (values) => {
    console.log('设置信息:', values);
  };

  return (
    <div className="settings-page">
      <h2 className="page-title">系统设置</h2>

      <div className="settings-content">
        {/* 个人信息 */}
        <Card title="个人信息" className="settings-card">
          <Form
            form={form}
            layout="vertical"
            initialValues={initialValues}
            onFinish={handleSubmit}
          >
            <Form.Item
              name="realName"
              label="真实姓名"
              rules={[{ required: true, message: '请输入真实姓名' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="请输入真实姓名" />
            </Form.Item>

            <Form.Item
              name="username"
              label="用户名"
              rules={[{ required: true, message: '请输入用户名' }]}
            >
              <Input prefix={<UserOutlined />} placeholder="请输入用户名" />
            </Form.Item>

            <Form.Item
              name="email"
              label="邮箱地址"
              rules={[
                { required: true, message: '请输入邮箱地址' },
                { type: 'email', message: '请输入有效的邮箱地址' },
              ]}
            >
              <Input prefix={<MailOutlined />} placeholder="请输入邮箱地址" />
            </Form.Item>

            <Form.Item
              name="phone"
              label="手机号码"
              rules={[
                { required: true, message: '请输入手机号码' },
                { pattern: /^1[3-9]\d{9}$/, message: '请输入有效的手机号' },
              ]}
            >
              <Input prefix={<UserOutlined />} placeholder="请输入手机号码" />
            </Form.Item>

            <Form.Item name="department" label="所在科室">
              <Select placeholder="请选择科室">
                <Option value="内科">内科</Option>
                <Option value="外科">外科</Option>
                <Option value="儿科">儿科</Option>
                <Option value="妇科">妇科</Option>
                <Option value="骨科">骨科</Option>
              </Select>
            </Form.Item>

            <Form.Item name="position" label="职称">
              <Select placeholder="请选择职称">
                <Option value="住院医师">住院医师</Option>
                <Option value="主治医师">主治医师</Option>
                <Option value="副主任医师">副主任医师</Option>
                <Option value="主任医师">主任医师</Option>
              </Select>
            </Form.Item>
          </Form>
        </Card>

        <Divider />

        {/* 安全设置 */}
        <Card title="安全设置" className="settings-card">
          <Form form={form} layout="vertical">
            <Form.Item name="updatePassword" label="修改密码">
              <Switch />
            </Form.Item>

            {form.watch('updatePassword') && (
              <>
                <Form.Item
                  name="oldPassword"
                  label="原密码"
                  rules={[{ required: true, message: '请输入原密码' }]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="请输入原密码"
                  />
                </Form.Item>

                <Form.Item
                  name="newPassword"
                  label="新密码"
                  rules={[
                    { required: true, message: '请输入新密码' },
                    { min: 6, message: '密码长度至少6位' },
                  ]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="请输入新密码"
                  />
                </Form.Item>

                <Form.Item
                  name="confirmPassword"
                  label="确认新密码"
                  dependencies={['newPassword']}
                  rules={[
                    { required: true, message: '请确认新密码' },
                    ({ getFieldValue }) => ({
                      validator(_, value) {
                        if (!value || getFieldValue('newPassword') === value) {
                          return Promise.resolve();
                        }
                        return Promise.reject(
                          new Error('两次输入的密码不一致')
                        );
                      },
                    }),
                  ]}
                >
                  <Input.Password
                    prefix={<LockOutlined />}
                    placeholder="请确认新密码"
                  />
                </Form.Item>
              </>
            )}
          </Form>
        </Card>

        <Divider />

        {/* 通知设置 */}
        <Card title="通知设置" className="settings-card">
          <Form form={form} layout="vertical">
            <Form.Item
              name="emailNotifications"
              label="邮件通知"
              valuePropName="checked"
            >
              <Switch
                checkedChildren="开启"
                unCheckedChildren="关闭"
                prefix={<MailOutlined />}
              />
            </Form.Item>

            <Form.Item
              name="smsNotifications"
              label="短信通知"
              valuePropName="checked"
            >
              <Switch
                checkedChildren="开启"
                unCheckedChildren="关闭"
                prefix={<NotificationOutlined />}
              />
            </Form.Item>

            <Form.Item
              name="pushNotifications"
              label="推送通知"
              valuePropName="checked"
            >
              <Switch
                checkedChildren="开启"
                unCheckedChildren="关闭"
                prefix={<BellOutlined />}
              />
            </Form.Item>
          </Form>
        </Card>

        <Divider />

        {/* 操作按钮 */}
        <div className="form-actions">
          <Space size="middle">
            <Button className="cancel-button" onClick={() => form.resetFields()}>
              重置
            </Button>
            <Button type="primary" htmlType="submit" onClick={() => form.submit()}>
              保存设置
            </Button>
          </Space>
        </div>
      </div>
    </div>
  );
};

export default Settings;
