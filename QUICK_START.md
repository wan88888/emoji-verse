# ⚡ 快速开始指南

## 方法 1: 使用配置脚本（推荐）

```bash
# 1. 运行配置脚本
chmod +x setup-env.sh
./setup-env.sh

# 2. 按提示输入你的 OpenAI API Key

# 3. 安装依赖
npm install

# 4. 启动项目
npm run dev
```

## 方法 2: 手动配置

### 步骤 1: 创建环境变量文件

在项目根目录创建一个名为 `.env.local` 的文件：

```bash
touch .env.local
```

### 步骤 2: 添加 API Key

编辑 `.env.local` 文件，添加以下内容：

```env
OPENAI_API_KEY=你的API密钥
```

**获取 API Key:**
1. 访问 https://platform.openai.com/api-keys
2. 登录或注册 OpenAI 账户
3. 点击 "Create new secret key"
4. 复制生成的 key（格式: `sk-xxxxxxxxxx...`）
5. 粘贴到 `.env.local` 文件中

### 步骤 3: 安装依赖

```bash
npm install
```

### 步骤 4: 启动开发服务器

```bash
npm run dev
```

### 步骤 5: 访问应用

打开浏览器访问: http://localhost:3000

## 🎯 第一次使用

1. **选择 Emoji** - 点击喜欢的 emoji（至少选 2 个）
2. **生成故事** - 点击"生成漫画故事"按钮
3. **欣赏创作** - 等待几秒，AI 会为你创作故事
4. **分享作品** - 可以下载或分享到社交媒体

## 💡 推荐的第一个故事

试试这些 emoji 组合：

- 🦊 🌲 💎 - 狐狸找宝藏
- 🚀 👽 🌟 - 太空冒险
- ☕ 💼 😴 - 上班日常

## ❓ 遇到问题？

### 问题 1: npm install 失败

```bash
# 清除缓存重试
rm -rf node_modules package-lock.json
npm install
```

### 问题 2: API Key 无效

检查：
- Key 是否以 `sk-` 开头
- 是否有多余空格
- OpenAI 账户是否有余额

### 问题 3: 端口被占用

```bash
# 使用其他端口
PORT=3001 npm run dev
```

### 问题 4: 找不到模块

```bash
# 重新安装依赖
npm install --force
```

## 📚 更多帮助

- 完整文档: [README.md](./README.md)
- 演示指南: [DEMO.md](./DEMO.md)
- 详细设置: [SETUP.md](./SETUP.md)

---

🎨 祝你创作愉快！

