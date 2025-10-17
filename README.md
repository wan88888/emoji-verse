# 🎨 Emoji Verse - AI 故事书

> 输入几个 emoji，AI 自动生成一页漫画故事 ✨

![Emoji Verse](https://img.shields.io/badge/Emoji-Verse-purple)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

## 📖 项目简介

Emoji Verse 是一个基于 AI 的创意故事生成器，用户只需选择几个 emoji，AI 就会自动创作出一个有趣的漫画短篇故事。非常适合：

- 🎭 **创意表达** - 用 emoji 讲述你的故事
- 📱 **社交分享** - 分享你的创意作品到社交媒体
- 🎓 **教育娱乐** - 寓教于乐的故事创作
- 🎬 **短视频创作** - 为视频创作提供灵感

## ✨ 核心特性

- 🎨 **丰富的 Emoji 库** - 包含表情、动物、食物、活动等多个分类
- 🤖 **AI 智能生成** - 使用 GPT-4 生成创意故事
- 📖 **漫画风格展示** - 以漫画格子的形式展示故事
- 🎭 **动画效果** - 流畅的过渡动画，提升用户体验
- 📤 **社交分享** - 支持分享到 Twitter、Facebook 等平台
- 💾 **下载功能** - 可以下载生成的故事

## 🚀 快速开始

### 前置要求

- Node.js 18+ 
- pnpm / npm / yarn
- OpenAI API Key

### 安装步骤

1. **克隆项目**

```bash
git clone <your-repo-url>
cd emoji-verse
```

2. **安装依赖**

```bash
npm install
# 或
pnpm install
# 或
yarn install
```

3. **配置环境变量**

创建 `.env.local` 文件并添加你的 OpenAI API Key：

```env
OPENAI_API_KEY=your_openai_api_key_here
```

> 💡 你可以从 [OpenAI Platform](https://platform.openai.com/api-keys) 获取 API Key

4. **启动开发服务器**

```bash
npm run dev
# 或
pnpm dev
# 或
yarn dev
```

5. **打开浏览器**

访问 [http://localhost:3000](http://localhost:3000) 即可使用！

## 📦 技术栈

- **框架**: [Next.js 14](https://nextjs.org/) (App Router)
- **语言**: [TypeScript](https://www.typescriptlang.org/)
- **样式**: [Tailwind CSS](https://tailwindcss.com/)
- **动画**: [Framer Motion](https://www.framer.com/motion/)
- **图标**: [Lucide React](https://lucide.dev/)
- **AI**: [OpenAI GPT-4](https://openai.com/)

## 🎯 使用方法

1. **选择 Emoji** - 从丰富的 emoji 库中选择 2-6 个 emoji
2. **生成故事** - 点击"生成漫画故事"按钮
3. **欣赏故事** - 以漫画形式阅读 AI 生成的创意故事
4. **分享作品** - 将你的故事分享到社交媒体

## 📂 项目结构

```
emoji-verse/
├── app/                      # Next.js App Router
│   ├── api/                  # API 路由
│   │   └── generate-story/   # 故事生成 API
│   ├── layout.tsx            # 根布局
│   ├── page.tsx              # 首页
│   └── globals.css           # 全局样式
├── components/               # React 组件
│   ├── EmojiPicker.tsx       # Emoji 选择器
│   └── StoryDisplay.tsx      # 故事展示组件
├── public/                   # 静态资源
├── package.json              # 依赖配置
├── tailwind.config.ts        # Tailwind 配置
├── tsconfig.json             # TypeScript 配置
└── README.md                 # 项目文档
```

## 🔧 配置选项

### OpenAI 模型配置

在 `app/api/generate-story/route.ts` 中可以调整：

```typescript
const completion = await openai.chat.completions.create({
  model: 'gpt-4-turbo-preview',  // 可以改为 'gpt-3.5-turbo' 降低成本
  temperature: 0.8,               // 控制创意程度 (0-1)
})
```

### 故事格子数量

在 API 提示词中可以修改格子数量（默认 4-6 个）

## 🌟 功能演示

### 1. 选择 Emoji
用户可以从多个分类中选择喜欢的 emoji

### 2. AI 生成故事
AI 会根据选择的 emoji 创作一个完整的故事

### 3. 漫画风格展示
故事以漫画格子的形式展示，每个格子包含：
- 对话或想法
- 相关的 emoji
- 旁白描述

### 4. 分享功能
支持分享到：
- Twitter
- Facebook
- 复制链接

## 🎨 自定义样式

项目使用 Tailwind CSS，你可以轻松自定义样式：

- `app/globals.css` - 全局样式和漫画面板样式
- `tailwind.config.ts` - Tailwind 主题配置
- 组件内联样式 - 使用 Tailwind 类名

## 🚢 部署

### Vercel（推荐）

1. 将代码推送到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. 添加环境变量 `OPENAI_API_KEY`
4. 部署！

### 其他平台

项目可以部署到任何支持 Next.js 的平台：
- Netlify
- Railway
- AWS Amplify
- 自托管

## 💡 开发建议

### API 成本优化

- 使用 `gpt-3.5-turbo` 代替 `gpt-4` 以降低成本
- 实现请求缓存机制
- 添加请求频率限制

### 功能扩展

- [ ] 添加用户认证
- [ ] 保存历史故事
- [ ] 更多分享选项（微信、微博）
- [ ] 生成图片/PDF 导出
- [ ] 多语言支持
- [ ] 自定义故事长度
- [ ] 主题切换（日间/夜间模式）

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 License

MIT License

## 🙏 致谢

- OpenAI 提供的强大 AI 能力
- Next.js 团队的优秀框架
- 所有开源贡献者

---

用 ❤️ 和 ☕ 制作 | Made for Hackathon 🚀

