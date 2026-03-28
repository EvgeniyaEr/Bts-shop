import { createSlice } from '@reduxjs/toolkit';

import type { Product } from './types';

interface ProductsState {
  items: Product[];
}

const initialState: ProductsState = {
  items: [
    {
      id: 'proof-black-edition',
      title: 'Proof Black Edition',
      subtitle: 'Collector vinyl drop',
      category: 'Albums',
      price: '$119',
      badge: 'new era',
      description: 'Матовый бокс с артбуком, silver foil insert и приглушённой editorial-подачей.',
      gradient: 'linear-gradient(135deg, #ffffff 0%, #f0e7df 56%, #d8cfc8 100%)',
    },
    {
      id: 'army-bomber',
      title: 'ARMY Stadium Bomber',
      subtitle: 'Signature outerwear',
      category: 'Apparel',
      price: '$189',
      badge: 'best seller',
      description: 'Структурный bomber с clean tailoring, тёмной фурнитурой и stage-ready fit.',
      gradient: 'linear-gradient(135deg, #f11840 0%, #f6d8de 42%, #f7efe8 100%)',
    },
    {
      id: 'universe-lightbox',
      title: 'Universe Lightbox',
      subtitle: 'Mood collectible',
      category: 'Collectibles',
      price: '$84',
      badge: 'limited',
      description: 'Настольный object с холодным свечением и минималистичной сценографией тура.',
      gradient: 'linear-gradient(135deg, #fffdf9 0%, #d9d1ca 34%, #bfc6cf 100%)',
    },
    {
      id: 'army-membership-plus',
      title: 'ARMY+ Membership',
      subtitle: 'Access & benefits',
      category: 'Membership',
      price: '$29',
      badge: 'digital',
      description: 'Ранний доступ к дропам, private offers и закрытый newsfeed для лояльной базы.',
      gradient: 'linear-gradient(135deg, #f4ece5 0%, #f8d3da 45%, #f11840 100%)',
    },
  ],
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {},
});

export const productsReducer = productsSlice.reducer;
