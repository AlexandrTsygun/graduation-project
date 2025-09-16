import { axiosInstance } from '../../api/axiosInstance';
import type { IArticle } from '../../types/article';
import type { AppDispatch } from '../index';
import * as actions from './articlesActions';

interface ArticlesResponse {
  results: IArticle[];
  count: number;
  next: string | null;
  previous: string | null;
}

interface FetchArticlesParams {
  limit?: number;
  offset?: number;
  ordering?: string;
  search?: string;
  updatedSince?: string;
}

export const fetchArticles = (params?: FetchArticlesParams) => {
  return async (dispatch: AppDispatch) => {
    try {
      dispatch(actions.setLoading());

      const queryParams = new URLSearchParams();
      queryParams.append('limit', params?.limit?.toString() || '9');

      if (params?.offset) {
        queryParams.append('offset', params.offset.toString());
      }

      if (params?.ordering) {
        queryParams.append('ordering', params.ordering);
      }

      if (params?.search) {
        queryParams.append('search', params.search);
      }

      if (params?.updatedSince) {
        const date = new Date();
        if (params.updatedSince === 'recent') {
          date.setDate(date.getDate() - 30);
          queryParams.append('updated_at_gt', date.toISOString().split('T')[0]);
        } else if (params.updatedSince === 'old') {
          date.setFullYear(date.getFullYear() - 1);
          queryParams.append('updated_at_lt', date.toISOString().split('T')[0]);
        }
      }

      const response = await axiosInstance.get<ArticlesResponse>(`/articles?${queryParams.toString()}`);
      dispatch(actions.setArticles(response.data));
    } catch (error: any) {
      dispatch(actions.setError('Не удалось загрузить новости'));
    }
  };
};

export const fetchMoreArticles = (url: string) => {
  return async (dispatch: AppDispatch) => {
    try {
      dispatch(actions.setLoading());
      const response = await axiosInstance.get<ArticlesResponse>(url);
      dispatch(actions.addArticles(response.data));
    } catch (error: any) {
      dispatch(actions.setError('Не удалось загрузить дополнительные новости'));
    }
  };
};

export const fetchArticleById = (id: number) => {
  return async (dispatch: AppDispatch) => {
    try {
      dispatch(actions.setLoading());
      const response = await axiosInstance.get<IArticle>(`/articles/${id}`);
      dispatch(actions.setSelected(response.data));
    } catch (error: any) {
      dispatch(actions.setError('Не удалось загрузить новость'));
    }
  };
};