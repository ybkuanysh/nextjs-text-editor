import { ArticleItem } from "@/backend-api/types/Article";

export async function getArticles(): Promise<Array<ArticleItem> | null> {
  return [
    {
      id: 1,
      created_at: Date.now(),
      title: "Как собрать OpenCV в Docker",
      description: "Полная инструкция",
    },
    {
      id: 2,
      created_at: Date.now(),
      title: "Swift Concurrency в действии",
      description: "Подробные примеры достойные production",
    },
  ];
}
