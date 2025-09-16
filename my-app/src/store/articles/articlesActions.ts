import { createAction } from '@reduxjs/toolkit';
import type { IArticle } from '../../types/article';

export const setLoading = createAction('articles/setLoading');
export const setError = createAction<string>('articles/setError');
export const setSelected = createAction<IArticle | null>('articles/setSelected');
export const setArticles = createAction<{
  results: IArticle[];
  count: number;
  next: string | null;
  previous: string | null;
}>('articles/setArticles');
export const addArticles = createAction<{
  results: IArticle[];
  count: number;
  next: string | null;
  previous: string | null;
}>('articles/addArticles');
export const clearArticles = createAction('articles/clearArticles');