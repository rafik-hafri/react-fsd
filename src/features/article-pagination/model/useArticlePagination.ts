import type { AppDispatch, RootState } from "@/app/stores/mainStore";
import { setPage } from "@/entities/article/model";
import { useDispatch, useSelector } from "react-redux";

export const useArticlePagination = () => {
  const dispatch: AppDispatch = useDispatch();
  const { page, total, isLoading } = useSelector(
    (state: RootState) => state.article
  );
  const goNext = page < Math.ceil(total / 10);
  const goPrev = page > 1;
  const handlePageChange = (pageNbr: number) => {
    if (pageNbr !== page) {
      dispatch(setPage(pageNbr));
    }
  };
  const onGoPrev = () => {
    if (goPrev) dispatch(setPage(page - 1));
  };
  const onGoNext = () => {
    if (goNext) dispatch(setPage(page + 1));
  };
  4;

  return {
    page,
    goNext,
    goPrev,
    isLoading,
    total,
    handlePageChange,
    onGoNext,
    onGoPrev,
  };
};
