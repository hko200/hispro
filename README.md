# 医疗管理系统

一个现代化的医疗管理系统Web应用，采用蓝白渐变色设计风格，提供患者管理、预约挂号、健康档案等核心功能。

## 技术栈

- **前端框架**: React 18
- **UI组件库**: Ant Design 6.x
- **构建工具**: Vite
- **状态管理**: React Context API
- **路由**: React Router v6
- **HTTP请求**: Axios
- **图标库**: Ant Design Icons
- **样式**: Less
- **主题**: 蓝白渐变主题

## 功能特色

### 1. 仪表板 (Dashboard)
- 统计数据可视化
- 最近预约和患者
- 待办事项
- 系统通知

### 2. 患者管理 (Patients)
- 患者列表展示
- 新增/编辑/删除患者
- 搜索和筛选功能
- 患者详情查看

### 3. 预约挂号 (Appointments)
- 预约列表管理
- 新增/编辑/删除预约
- 预约时间选择
- 状态管理

### 4. 健康档案 (Records)
- 病历管理
- 检查报告
- 用药记录
- 过敏史
- 文件上传功能

### 5. 系统设置 (Settings)
- 个人信息管理
- 安全设置
- 通知设置
- 密码修改

## 项目结构

```
medical-app/
├── src/
│   ├── components/          # 公共组件
│   │   ├── Header/         # 顶部导航栏
│   │   ├── Sidebar/        # 侧边栏
│   │   ├── Card/           # 卡片组件
│   │   └── Loading/        # 加载组件
│   ├── pages/             # 页面组件
│   │   ├── Dashboard/     # 仪表板
│   │   ├── Patients/      # 患者管理
│   │   ├── Appointments/  # 预约挂号
│   │   ├── Records/       # 健康档案
│   │   └── Settings/      # 系统设置
│   ├── services/          # API服务
│   ├── utils/             # 工具函数
│   ├── context/           # 全局状态管理
│   ├── styles/            # 全局样式
│   ├── App.jsx            # 应用入口组件
│   └── main.jsx           # 程序入口
├── public/                # 静态资源
├── index.html             # HTML模板
├── package.json           # 项目配置
└── vite.config.js         # Vite配置
```

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

服务器将在 `http://localhost:5173` 上运行。

### 构建生产版本

```bash
npm run build
```

构建产物将生成在 `dist` 目录下。

### 预览生产版本

```bash
npm run preview
```

## 设计风格

### 配色方案
- **主色调**: 蓝色 (#1890ff)
- **渐变色彩**: 从浅蓝 (#e6f7ff) 到深蓝 (#1890ff)
- **辅助色**: 白色 (#ffffff)
- **文字色**: 深灰 (#262626)、中灰 (#595959)、浅灰 (#8c8c8c)
- **成功色**: 绿色 (#52c41a)
- **警告色**: 黄色 (#faad14)
- **错误色**: 红色 (#f5222d)

### 界面特点
- 清晰的区域分隔
- 充足的留白
- 蓝白渐变背景
- 卡片式设计
- 平滑的动画效果
- 响应式布局

## 浏览器支持

- Chrome (推荐)
- Firefox
- Safari
- Edge

## 开发说明

### 模拟数据
项目使用模拟数据进行开发测试，数据位于 `src/services/mockData.js`。

### API服务
API接口定义在 `src/services/api.js`，使用Axios进行HTTP请求。

### 工具函数
常用工具函数位于 `src/utils/utils.js`，包括：
- 日期格式化
- 验证函数
- 防抖/节流
- 文件大小格式化

## 许可证

MIT License

## 作者

Claude Code Assistant
