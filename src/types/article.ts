export type Topic = 
  | "Наука сна" 
  | "Сновидения" 
  | "Явления" 
  | "Советы";

// Новая структура для блоков контента
export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; title?: string; text: string; variant?: "info" | "warning" | "fact" };

export interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: ArticleBlock[]; // Заменили string на массив блоков
  topic: Topic;
  readTime: number;
  date: string;
  image?: string;
}