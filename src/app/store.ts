import { configureStore } from '@reduxjs/toolkit';

import { productsReducer } from '../entities/product/model/productsSlice';

export const store = configureStore({
  reducer: {
    products: productsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
