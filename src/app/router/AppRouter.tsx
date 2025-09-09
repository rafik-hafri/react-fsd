import { Routes, Route } from "react-router-dom";
import { ROUTES } from "@/shared/config";
import HomePage from "@/pages/HomePage";
import LoginPage from "@/pages/LoginPage";
import ArticleReadPage from "@/pages/ArticleReadPage";
import ArticleEditPage from "@/pages/ArticleEditPage";

export const AppRouter = () => {
  return (
    <Routes>
      <Route path={ROUTES.HOME} element={<HomePage />} />
      <Route path={ROUTES.LOGIN} element={<LoginPage />} />
      <Route path={ROUTES.ARTICLLE_READ} element={<ArticleReadPage />} />
      <Route path={ROUTES.ARTICLE_EDIT} element={<ArticleEditPage />} />
    </Routes>
  );
};
