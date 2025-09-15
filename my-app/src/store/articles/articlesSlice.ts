import { createSlice } from '@reduxjs/toolkit';
import type { IArticle } from '../../types/article';
import * as actions from './articlesActions';

interface ArticlesState {
  list: IArticle[];
  isLoading: boolean;
  error: string | null;
  selected: IArticle | null;
  count: number;
  next: string | null;
  previous: string | null;
}

const initialState: ArticlesState = {
  list: [],
  isLoading: false,
  error: null,
  selected: null,
  count: 0,
  next: null,
  previous: null,
};

export const articlesSlice = createSlice({
  name: 'articles',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(actions.setLoading, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(actions.setArticles, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.list = action.payload.results;
        state.count = action.payload.count;
        state.next = action.payload.next;
        state.previous = action.payload.previous;
      })
      .addCase(actions.setError, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(actions.setSelected, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.selected = action.payload;
      })
      .addCase(actions.addArticles, (state, action) => {
        state.isLoading = false;
        state.error = null;
        state.list = [...state.list, ...action.payload.results];
        state.count = action.payload.count;
        state.next = action.payload.next;
        state.previous = action.payload.previous;
      })
      .addCase(actions.clearArticles, (state) => {
        state.list = [];
        state.count = 0;
        state.next = null;
        state.previous = null;
      });
  },
});

export default articlesSlice.reducer;