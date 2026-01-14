import type { Metadata } from "next";
import { getArticles } from "@/services/articles";
import { ArticleCard } from "@/components/article-card";

export const metadata: Metadata = {
  title: "Articles",
};

export default async function Home() {
  const articles = await getArticles();
  return (
    <main className="flex flex-col h-full max-w-7xl items-center">
      <div className="flex flex-col h-full max-w-4xl w-full gap-5 p-4">
        {articles &&
          articles.length > 0 &&
          articles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
      </div>
    </main>
  );
}
