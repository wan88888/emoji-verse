# 🤝 贡献指南

感谢你对 Emoji Verse 的兴趣！

## 如何贡献

### 报告 Bug
1. 检查 Issues 中是否已有相同问题
2. 创建新 Issue，包含：
   - 问题描述
   - 复现步骤
   - 预期行为
   - 实际行为
   - 截图（如有）

### 提出新功能
1. 在 Issues 中描述你的想法
2. 说明功能的用途和价值
3. 等待维护者反馈

### 提交代码

#### 1. Fork 项目
```bash
# Fork 本项目到你的账户
# 然后克隆到本地
git clone https://github.com/your-username/emoji-verse.git
cd emoji-verse
```

#### 2. 创建分支
```bash
git checkout -b feature/your-feature-name
# 或
git checkout -b fix/your-bug-fix
```

#### 3. 开发
```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 进行你的修改...
```

#### 4. 提交
```bash
git add .
git commit -m "feat: 添加新功能"
# 或
git commit -m "fix: 修复某个 bug"
```

#### 5. Push 并创建 PR
```bash
git push origin feature/your-feature-name
# 然后在 GitHub 上创建 Pull Request
```

## 代码规范

### Commit 信息格式
```
<type>: <description>

[optional body]
```

Types:
- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式
- `refactor`: 重构
- `test`: 测试
- `chore`: 构建/工具

### 代码风格
- 使用 TypeScript
- 遵循 ESLint 规则
- 使用 Prettier 格式化
- 组件使用函数式组件
- 添加适当的注释

### 测试
- 确保现有功能不受影响
- 为新功能添加测试（如需要）

## 开发环境

### 必需
- Node.js 18+
- npm/pnpm/yarn
- OpenAI API Key

### 推荐
- VS Code + 推荐扩展
- Git

## 问题？

有任何问题欢迎在 Issues 中提问！

---

感谢你的贡献！❤️

