# 🚀 快速设置指南

## 第一步：安装依赖

```bash
npm install
```

## 第二步：配置 API Key

1. 访问 [OpenAI Platform](https://platform.openai.com/api-keys) 获取 API Key
2. 创建 `.env.local` 文件
3. 添加你的 API Key：

```env
OPENAI_API_KEY=sk-your-api-key-here
```

## 第三步：启动项目

```bash
npm run dev
```

## 第四步：访问应用

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 🎉 开始使用！

1. 选择 2-6 个 emoji
2. 点击"生成漫画故事"
3. 欣赏你的 AI 创作！

## ⚠️ 常见问题

### API Key 无效
- 确保你的 API Key 以 `sk-` 开头
- 检查 API Key 是否有额外的空格
- 确认你的 OpenAI 账户有可用余额

### 生成失败
- 检查网络连接
- 确认 API Key 已正确配置
- 查看终端错误信息

### 端口已被占用
```bash
# 使用其他端口启动
PORT=3001 npm run dev
```

## 💡 提示

- 首次使用可能需要等待几秒钟安装依赖
- 建议使用 Chrome 或 Edge 浏览器以获得最佳体验
- 每次生成故事会消耗少量 API 额度（约 $0.01-0.05）

需要帮助？查看 [README.md](./README.md) 了解更多信息！

