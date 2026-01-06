export interface Work {
  id: string
  title: string
  author: string
  thumbnail: string
  description: string
  tags: string[]
  category: "Web" | "アプリ" | "ゲーム" | "その他"
  techStack: string[]
  urls: {
    preview?: string
    external?: string
  }
  createdAt: string
  featured?: boolean
  authorProfile?: {
    name: string
    class: string
    profileImage?: string
    comment?: string
  }
}

export interface Creator {
  name: string
  class: string
  profileImage?: string
  comment?: string
}
