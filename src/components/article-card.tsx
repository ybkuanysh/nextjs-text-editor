import { ArticleItem } from "@/backend-api/types/Article";

export function ArticleCard({ article }: { article: ArticleItem }) {
  const formattedDate = new Intl.DateTimeFormat("ru-RU", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
  }).format(new Date(article.created_at));

  return (
    <div className="flex flex-row items-start justify-between w-full p-4 border border-gray-300 rounded-lg">
      <div>
        <h3 className="text-lg font-semibold">{article.title}</h3>
        <p className="text-black opacity-70">{article.description}</p>
      </div>
      <div className="text-sm text-gray-500">{formattedDate}</div>
    </div>
  );
}
