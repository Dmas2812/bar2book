import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  items: [
    { id: 1, nome: "La Storia del Bere", prezzo: 15, categoria: "Vintage" },
    { id: 2, nome: "Le ricette: dalle origini ai giorni nostri", prezzo: 20, categoria: "All-Time" },
    { id: 3, nome: "Modern Mixology: Come tutto è cambiato", prezzo: 25, categoria: "Modern" },
  ],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: {
      prepare: (prodotto) => ({
        payload: { ...prodotto, id: nanoid() },
      }),
      reducer: (state, action) => {
        state.items.push(action.payload);
      },
    },
    updateProduct: (state, action) => {
      const { id, nome, prezzo, categoria } = action.payload;
      const idx = state.items.findIndex(p => p.id === id);
      if (idx !== -1) {
        state.items[idx] = { id, nome, prezzo, categoria };
      }
    },
    deleteProduct: (state, action) => {
      state.items = state.items.filter(p => p.id !== action.payload);
    },
  },
});

export const { addProduct, updateProduct, deleteProduct } = productsSlice.actions;
export default productsSlice.reducer;
