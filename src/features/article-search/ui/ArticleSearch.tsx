import { useArticleSearch } from "../model";
import { Button, Input } from "@/shared/ui";
import { X } from "lucide-react";

function ArticleSearch() {
  const { searchQuery, setSearchQuery } = useArticleSearch();

  return (
    <div className="relative w-full">
      <Input
        type="text"
        value={searchQuery}
        className="pr-10"
        onChange={(e) => setSearchQuery(e.target.value)}
      />
      {searchQuery && (
        <Button
          size={"icon"}
          variant={"ghost"}
          className="absolute right-1 top-1/2 -translate-y-1/2 to-muted-foreground hover:text-foreground"
          onClick={() => setSearchQuery("")}
        >
          <X className="w-4 h-4" />
        </Button>
      )}
    </div>
  );
}

export default ArticleSearch;
