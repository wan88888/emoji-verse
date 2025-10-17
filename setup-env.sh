#!/bin/bash

# Emoji Verse 环境配置脚本

echo "🎨 Emoji Verse - 环境配置向导"
echo "================================"
echo ""

# 检查是否已存在 .env.local
if [ -f ".env.local" ]; then
    echo "⚠️  发现已存在的 .env.local 文件"
    read -p "是否要覆盖? (y/N): " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ 已取消"
        exit 0
    fi
fi

echo "📝 请输入你的 OpenAI API Key"
echo "   (可以从 https://platform.openai.com/api-keys 获取)"
echo ""
read -p "API Key: " api_key

# 验证 API Key 格式
if [[ ! $api_key =~ ^sk- ]]; then
    echo "❌ 错误: API Key 应该以 'sk-' 开头"
    exit 1
fi

# 创建 .env.local 文件
cat > .env.local << EOF
# OpenAI API Key
# 自动生成于 $(date)
OPENAI_API_KEY=$api_key
EOF

echo ""
echo "✅ 配置完成！"
echo ""
echo "📂 已创建 .env.local 文件"
echo ""
echo "🚀 下一步："
echo "   1. 运行 'npm install' 安装依赖"
echo "   2. 运行 'npm run dev' 启动开发服务器"
echo "   3. 访问 http://localhost:3000"
echo ""
echo "🎉 开始创作你的 Emoji 故事吧！"

