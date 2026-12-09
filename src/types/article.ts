export type Topic = 
  | "Наука сна" 
  | "Сновидения" 
  | "Явления" 
  | "Советы";

export interface Article {
  id: string;
  slug: string;       // для URL (например, /articles/fazy-sna)
  title: string;
  description: string;
  content: string;    // Пока просто текст
  topic: Topic;
  readTime: number;   // Время чтения в минутах
  date: string;       // Дата публикации
  image?: string;     // Ссылка на картинку (опционально)
}