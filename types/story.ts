export interface StoryPanel {
  text: string
  emoji: string
  narration: string
}

export interface Story {
  title: string
  panels: StoryPanel[]
}

export interface GenerateStoryRequest {
  emojis: string[]
}

export interface GenerateStoryResponse extends Story {}

