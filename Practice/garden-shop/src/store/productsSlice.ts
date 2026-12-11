import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

const API = 'http://localhost:3333';

export interface Category {
  id: number;
  title: string;
  image?: string;
}

export interface Product {
  id: number;
  title: string;
  price: number;
  discont_price?: number | null;
  description?: string;
  image?: string;
  categoryId?: number;
}

interface ProductsState {
  categories: Category[];
  products: Product[];
  selectedProduct: Product | null;
  selectedCategory: number | null;
  loading: boolean;
  error: string | null;
}

export const fetchCategories = createAsyncThunk<Category[]>(
  'products/fetchCategories',
  async () => {
    const res = await fetch(`${API}/categories/all`);
    return res.json();
  }
);

export const fetchProducts = createAsyncThunk<
  Product[],
  void,
  { state: { products: ProductsState } }
>('products/fetchProducts', async (_, { getState }) => {
  const categoryId = getState().products.selectedCategory;
  const url = categoryId
    ? `${API}/categories/${categoryId}`
    : `${API}/products/all`;
  const res = await fetch(url);
  return res.json();
});

export const fetchProductById = createAsyncThunk<Product, number>(
  'products/fetchProductById',
  async (id) => {
    const res = await fetch(`${API}/products/${id}`);
    if (!res.ok) throw new Error('Товар не найден');
    return res.json();
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    categories: [],
    products: [],
    selectedProduct: null,
    selectedCategory: null,
    loading: false,
    error: null,
  } as ProductsState,
  reducers: {
    selectCategory(state, action: PayloadAction<number>) {
      state.selectedCategory = action.payload;
    },
    clearSelectedCategory(state) {
      state.selectedCategory = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
        state.loading = false;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.error = action.error.message || 'Ошибка загрузки категорий';
        state.loading = false;
      })
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.products = action.payload;
        state.loading = false;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.error = action.error.message || 'Ошибка загрузки товаров';
        state.loading = false;
      })
      .addCase(fetchProductById.pending, (state) => {
        state.loading = true;
        state.selectedProduct = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.selectedProduct = action.payload;
        state.loading = false;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.error = action.error.message || 'Ошибка загрузки товара';
        state.loading = false;
      });
  },
});

export const { selectCategory, clearSelectedCategory } = productsSlice.actions;
export default productsSlice.reducer;