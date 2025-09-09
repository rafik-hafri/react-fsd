import { useSelector } from "react-redux";
import { useArticleList } from "../model";
import type { RootState } from "@/app/stores/mainStore";
import { Link, Loader } from "lucide-react";
import { ArticleCard } from "@/entities/article/ui";
import { Button } from "@/shared/ui";
import { DeleteArticleButton } from "@/features/article-delete/ui";

function ArticleList() {
  const { articles, isLoading } = useArticleList();
  const { user } = useSelector((state: RootState) => state.user);
  if (isLoading) {
    return <Loader />;
  }
  return (
    <div>
      {articles.length === 0 ? (
        <p>no articles</p>
      ) : (
        articles?.map((article) => {
          return (
            <ArticleCard key={article.id} article={article}>
              {user?.id && (
                <>
                  <Link to={`/articles/${article.id}`}>
                    <Button variant={"outline"}>Edit</Button>
                  </Link>
                  <DeleteArticleButton id={article.id} />
                </>
              )}
            </ArticleCard>
          );
        })
      )}
    </div>
  );
}

export default ArticleList;
