# 🚀 部署指南

## 方案一：Vercel 部署（推荐）

### 1. 准备工作
```bash
# 确保代码已提交到 Git
git add .
git commit -m "Ready for deployment"

# 推送到 GitHub（如果还没有）
# 先在 GitHub 创建仓库，然后：
git remote add origin https://github.com/你的用户名/emoji-verse.git
git branch -M main
git push -u origin main
```

### 2. 部署到 Vercel
1. 访问 https://vercel.com
2. 使用 GitHub 账号登录
3. 点击 "Add New Project"
4. 选择你的 `emoji-verse` 仓库
5. 配置环境变量：
   - 点击 "Environment Variables"
   - 添加：`OPENAI_API_KEY` = 你的API密钥
   - 添加：`OPENAI_BASE_URL` = https://api.deepseek.com
   - 添加：`AI_MODEL` = deepseek-chat
6. 点击 "Deploy"

### 3. 完成
- 几分钟后部署完成
- 获得永久域名：`your-project.vercel.app`
- 每次 git push 都会自动部署

## 方案二：ngrok 临时访问（快速演示）

### 1. 安装 ngrok
```bash
# macOS
brew install ngrok

# 或访问 https://ngrok.com 下载
```

### 2. 启动隧道
```bash
# 确保项目正在运行（npm run dev）
# 在新终端执行：
ngrok http 3000
```

### 3. 获取公网地址
- ngrok 会显示类似：`https://xxxx-xx-xx-xx-xx.ngrok-free.app`
- 这个地址可以公网访问
- **注意**：关闭 ngrok 后地址失效

## 方案三：Netlify 部署

1. 访问 https://netlify.com
2. 连接 GitHub 仓库
3. 构建设置：
   - Build command: `npm run build`
   - Publish directory: `.next`
4. 添加环境变量
5. 部署

## 推荐方案对比

| 方案 | 速度 | 持久性 | 成本 | 适用场景 |
|------|------|--------|------|----------|
| **Vercel** | 快 | 永久 | 免费 | 黑客松提交、正式项目 ⭐ |
| **ngrok** | 最快 | 临时 | 免费 | 快速演示、测试 |
| **Netlify** | 快 | 永久 | 免费 | 备选方案 |

## 🎯 黑客松推荐流程

### 1. 立即演示（1分钟）
```bash
ngrok http 3000
```
→ 获得临时公网地址，立即可以演示

### 2. 提交项目（5分钟）
- 部署到 Vercel
- 获得永久域名
- 写入项目 README

### 3. 更新 README
添加项目地址：
```markdown
## 🌐 在线演示
https://your-project.vercel.app
```

## 环境变量清单

部署时需要设置的环境变量：

```env
# 必需
OPENAI_API_KEY=your-deepseek-api-key

# DeepSeek 配置（可选，默认已设置）
OPENAI_BASE_URL=https://api.deepseek.com
AI_MODEL=deepseek-chat
```

## 常见问题

### Q: Vercel 部署失败？
A: 检查：
- 环境变量是否正确设置
- `package.json` 中的 build 脚本是否存在
- Node.js 版本是否兼容（推荐 18+）

### Q: API Key 安全吗？
A: 是的，环境变量：
- 不会暴露在前端代码中
- 只在服务器端使用
- Vercel 加密存储

### Q: 可以使用自定义域名吗？
A: 可以，在 Vercel 项目设置中：
- Settings → Domains
- 添加你的域名
- 配置 DNS 记录

## 性能优化

部署后可以：
- 启用 Vercel Edge Functions（自动）
- 使用 CDN 加速（自动）
- 配置缓存策略

---

🎉 祝部署顺利！有问题随时查看文档。

