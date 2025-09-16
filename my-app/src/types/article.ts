export interface IArticle {
  id: number;
  title: string;
  url: string;
  image_url?: string;
  summary?: string;
  published_at: string;
  updated_at: string;
  news_site?: string;
}