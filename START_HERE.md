# 🚀 立即开始使用 Emoji Verse！

## ⚡ 快速启动（3 分钟）

### 1️⃣ 安装依赖
```bash
npm install
```
或者使用其他包管理器：
```bash
pnpm install  # 或
yarn install
```

### 2️⃣ 配置 API Key

**重要！** 你需要一个 OpenAI API Key 才能使用此项目。

#### 获取 API Key：
1. 访问 https://platform.openai.com/api-keys
2. 登录你的 OpenAI 账户（如果没有账户，需要先注册）
3. 点击 "Create new secret key"
4. 复制生成的 API Key（以 `sk-` 开头）

#### 配置 API Key：
创建一个名为 `.env.local` 的文件（在项目根目录），内容如下：

```env
OPENAI_API_KEY=sk-your-actual-api-key-here
```

**注意：** 
- 请替换 `sk-your-actual-api-key-here` 为你的真实 API Key
- ⚠️ 不要将 `.env.local` 文件提交到 Git（已在 .gitignore 中）

### 3️⃣ 启动开发服务器
```bash
npm run dev
```

### 4️⃣ 打开浏览器
访问：http://localhost:3000

## 🎉 开始使用！

1. **选择 Emoji** - 从分类中选择 2-6 个你喜欢的 emoji
2. **生成故事** - 点击 "生成漫画故事" 按钮
3. **欣赏创作** - 查看 AI 为你创作的精彩故事
4. **分享作品** - 下载或分享你的故事到社交媒体

## 💡 示例组合

尝试这些有趣的 emoji 组合：

- 🦊 🌲 💎 🗺️ - 森林寻宝冒险
- 🚀 👽 🌟 🔭 - 太空探索之旅
- ☕ 💼 🚗 🏠 - 上班族的一天
- 🐱 🐟 🏠 😴 - 小猫的日常
- 🎨 🖼️ ✨ 🎭 - 艺术创作之旅

## ❓ 遇到问题？

### API Key 无效
- 确保 API Key 以 `sk-` 开头
- 检查是否有额外的空格
- 确认 OpenAI 账户有可用余额

### 端口被占用
```bash
PORT=3001 npm run dev
```

### 安装失败
```bash
# 清除缓存重试
rm -rf node_modules package-lock.json
npm install
```

### 更多帮助
- 查看 [README.md](./README.md) - 完整文档
- 查看 [SETUP.md](./SETUP.md) - 详细设置指南
- 查看 [DEMO.md](./DEMO.md) - 演示说明

## 📚 更多资源

- **技术栈**: Next.js 14 + TypeScript + Tailwind CSS
- **AI 模型**: OpenAI GPT-4
- **源码**: 完全开源，欢迎贡献

## 💰 成本说明

每次生成故事大约消耗：
- GPT-4: $0.01 - $0.05
- GPT-3.5: $0.001 - $0.005（如果切换到 GPT-3.5）

建议：
- 开发测试时可以切换到 GPT-3.5 节省成本
- 在 `app/api/generate-story/route.ts` 中修改模型

## 🎯 黑客松提示

如果你要在黑客松中展示这个项目：

1. **提前测试** - 确保 API Key 配置正确
2. **准备示例** - 提前想好几个有趣的 emoji 组合
3. **展示亮点** - 强调 AI 创意、漫画风格、分享功能
4. **讲好故事** - 解释为什么用户需要这个产品

查看 [DEMO.md](./DEMO.md) 获取详细的演示指南！

---

🎨 现在开始创作你的第一个 Emoji 故事吧！

