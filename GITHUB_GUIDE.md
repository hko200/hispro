# GitHub仓库创建和代码上传指南

## 方法一：使用GitHub网站（推荐）

### 1. 创建新仓库
1. 登录你的GitHub账户
2. 点击右上角的「+」号，选择「New repository」
3. 填写仓库信息：
   - **Repository name**: `medical-management-system`（建议）
   - **Description**: `一个现代化的医疗管理系统Web应用，采用蓝白渐变色设计风格`
   - **Visibility**: 选择「Public」（公开）
   - 勾选「Add a README file」（可选，我们已经有README.md）
   - 点击「Create repository」

### 2. 配置远程仓库
1. 复制新仓库的SSH或HTTPS地址
2. 在项目根目录打开终端/命令行
3. 配置远程仓库：

```bash
# 替换为你的仓库地址
git remote add origin https://github.com/你的用户名/仓库名.git

# 验证配置
git remote -v
```

### 3. 推送代码到GitHub
```bash
# 推送master分支到远程仓库
git push -u origin master
```

## 方法二：使用GitHub CLI（需要安装）

### 1. 安装GitHub CLI
- **Windows**: 使用Scoop或Chocolatey安装
  ```powershell
  scoop install gh
  # 或
  choco install gh
  ```
- **Mac**: 使用Homebrew安装
  ```bash
  brew install gh
  ```
- **Linux**: 按照官方文档安装

### 2. 登录GitHub
```bash
gh auth login
```
按照提示选择登录方式（浏览器或token）

### 3. 创建并推送仓库
```bash
# 在当前目录创建仓库（会自动初始化）
gh repo create medical-management-system --public --description "医疗管理系统"

# 推送代码
git push -u origin master
```

## 注意事项

### 1. 代码大小限制
- GitHub单个文件限制为100MB
- 我们的项目构建后大小约为1.2MB，符合要求

### 2. 分支管理
- 建议使用`master`作为主分支
- 开发新功能时创建独立分支

### 3. 提交信息规范
- 使用中文或英文提交信息
- 格式：`类型: 内容`，如`feat: 添加患者管理功能`

### 4. 常见错误处理

**错误1：权限不足**
```bash
# 使用HTTPS地址时，需要输入GitHub用户名和token
# 创建token：https://github.com/settings/tokens
```

**错误2：远程仓库已存在**
```bash
# 删除旧的远程仓库配置
git remote rm origin

# 重新添加
git remote add origin 新的仓库地址
```

**错误3：无法连接到远程仓库**
```bash
# 检查网络连接
# 尝试使用SSH协议代替HTTPS
```

## 仓库结构说明

```
medical-management-system/
├── src/                    # 源代码
├── dist/                   # 构建产物（会被忽略）
├── public/                 # 静态资源
├── README.md              # 项目说明
├── package.json           # 依赖配置
└── vite.config.js         # 构建配置
```

## 成功标志

代码推送成功后，你可以：
1. 在GitHub仓库页面看到代码
2. 检查项目结构是否完整
3. 点击「Actions」标签查看是否有自动化工作流

## 下一步

代码上传成功后，你可以：
1. 邀请团队成员加入仓库
2. 设置项目看板和问题跟踪
3. 配置CI/CD自动化部署
4. 添加项目描述和标签
