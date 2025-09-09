import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  addArticleApi,
  deleteArticleApi,
  editArticleApi,
  getArticlesApi,
} from "../api";
import { toast } from "sonner";
import type { Article } from "./types";

export const getArticles = createAsyncThunk(
  "acticles/getArticles",
  async (
    {
      page = 1,
      limit = 10,
      searchQuery = "",
    }: { page?: number; limit?: number; searchQuery?: string },
    thunkAPI
  ) => {
    try {
      const response = await getArticlesApi({
        _page: page,
        _per_page: limit,
        title_like: searchQuery,
      });
      return response;
    } catch (error) {
      toast.error((error as Error).message);
      return thunkAPI.rejectWithValue((error as Error).message);
    }
  }
);

export const editArticle = createAsyncThunk(
  "articles/editArticle",
  async (article: Article, thunkAPI) => {
    try {
      const updatedArticle = await editArticleApi(article);
      toast.success("Article updated");
      return updatedArticle;
    } catch (error) {
      toast.error((error as Error).message);
      return thunkAPI.rejectWithValue((error as Error).message);
    }
  }
);

export const addArticle = createAsyncThunk(
  "article/addArticle",
  async (article: Omit<Article, "id">, thunkAPI) => {
    try {
      const newArticle = await addArticleApi(article);
      toast.success("Article added");
      return newArticle;
    } catch (error) {
      toast.error((error as Error).message);
      return thunkAPI.rejectWithValue((error as Error).message);
    }
  }
);

export const deleteArticle = createAsyncThunk(
  "article/deleteArticle",
  async (id: string, thunkAPI) => {
    try {
      await deleteArticleApi(id);
      toast.success("Article removed");
      return id;
    } catch (error) {
      toast.error((error as Error).message);
      return thunkAPI.rejectWithValue((error as Error).message);
    }
  }
);
