import type { AppDispatch, RootState } from "@/app/stores/mainStore";
import { setSearchQuery as setSearchQueryAction } from "@/entities/article/model";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useDebouncedValue } from "@/shared/lib";

export const useArticleSearch = () => {
  const dispatch: AppDispatch = useDispatch();
  const { searchQuery } = useSelector((state: RootState) => state.article);
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const debouncedQuery = useDebouncedValue(localQuery, 2000);

  useEffect(() => {
    if (debouncedQuery !== searchQuery) {
      dispatch(setSearchQueryAction(debouncedQuery));
    }
  }, [dispatch, debouncedQuery, searchQuery]);

  return {
    searchQuery: localQuery,
    setSearchQuery: setLocalQuery,
  };
};
