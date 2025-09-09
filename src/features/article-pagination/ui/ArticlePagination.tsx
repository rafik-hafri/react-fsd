import { useArticlePagination } from "../model";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/shared/ui";

function ArticlePagination() {
  const { page, goNext, goPrev, handlePageChange, onGoNext, onGoPrev, total } =
    useArticlePagination();

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href="#"
            onClick={onGoPrev}
            className={!goPrev ? "pointer-events-none opacity-50" : ""}
          />
        </PaginationItem>
        {new Array(total > 0 && Math.ceil(total / 10))
          .fill(0)
          .map((_, index) => {
            return (
              <PaginationItem
                key={index}
                onClick={() => handlePageChange(index + 1)}
                className="px-4 text-sm to-muted-foreground"
              >
                <PaginationLink href="#" isActive={page === index + 1}>
                  {index + 1}
                </PaginationLink>
              </PaginationItem>
            );
          })}
        <PaginationItem>
          <PaginationNext
            href="#"
            onClick={onGoNext}
            className={!goNext ? "pointer-events-none opacity-50" : ""}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}

export default ArticlePagination;
