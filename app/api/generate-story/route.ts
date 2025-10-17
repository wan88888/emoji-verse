import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

// Initialize OpenAI-compatible client (支持 DeepSeek API)
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL || 'https://api.deepseek.com',
})

export async function POST(request: NextRequest) {
  try {
    const { emojis } = await request.json()

    if (!emojis || !Array.isArray(emojis) || emojis.length < 2) {
      return NextResponse.json(
        { error: '请提供至少 2 个 emoji' },
        { status: 400 }
      )
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: '未配置 API Key' },
        { status: 500 }
      )
    }

    // Create prompt for story generation - 九宫格漫画
    const prompt = `你是一个创意故事大师。请根据以下 emoji 创作一个九宫格漫画故事：${emojis.join(' ')}

要求：
1. 故事要有创意、有趣、引人入胜
2. 必须生成恰好 9 个漫画格子（九宫格形式）
3. 每个格子包含：简短对话（10字以内）、使用的emoji、简短旁白（15字以内）
4. 九宫格结构：
   - 格子1-3：故事开端和铺垫
   - 格子4-6：冲突和发展
   - 格子7-9：高潮和结局
5. 尽可能使用提供的所有 emoji
6. 对话和旁白要简洁有力，适合漫画格子

请以 JSON 格式返回，格式如下：
{
  "title": "故事标题（6-8字）",
  "panels": [
    {
      "text": "简短对话",
      "emoji": "主要emoji",
      "narration": "简短旁白"
    }
  ]
}

请确保返回纯 JSON，不要包含其他文字，必须恰好9个格子。`

    // Call AI API (支持 OpenAI/DeepSeek 等兼容接口)
    const modelName = process.env.AI_MODEL || 'deepseek-chat'
    
    const completion = await openai.chat.completions.create({
      model: modelName,
      messages: [
        {
          role: 'system',
          content: '你是一个专业的故事创作者，擅长用 emoji 创作有趣的漫画故事。你的回复必须是纯 JSON 格式。',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.8,
    })

    const responseText = completion.choices[0].message.content
    if (!responseText) {
      throw new Error('AI 未返回内容')
    }

    // 清理 markdown 代码块标记（DeepSeek 可能会返回 ```json ... ```）
    let cleanedText = responseText.trim()
    if (cleanedText.startsWith('```json')) {
      cleanedText = cleanedText.replace(/^```json\s*/, '')
    }
    if (cleanedText.startsWith('```')) {
      cleanedText = cleanedText.replace(/^```\s*/, '')
    }
    if (cleanedText.endsWith('```')) {
      cleanedText = cleanedText.replace(/\s*```$/, '')
    }

    // Parse the JSON response
    const story = JSON.parse(cleanedText)

    // Validate the response structure
    if (!story.title || !Array.isArray(story.panels) || story.panels.length === 0) {
      throw new Error('故事格式无效')
    }

    return NextResponse.json(story)
  } catch (error: any) {
    console.error('生成故事时出错:', error)
    return NextResponse.json(
      { error: error.message || '生成故事失败' },
      { status: 500 }
    )
  }
}

