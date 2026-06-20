import { createSlice } from "@reduxjs/toolkit";

const loadFavorites = () => {
  try {
    const favorites = localStorage.getItem("favorites");
    return favorites ? JSON.parse(favorites) : [];
  } catch (error) {
    return [];
  }
};

const saveFavorites = (favorites) => {
  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );
};

const favoriteSlice = createSlice({
  name: "favorites",

  initialState: loadFavorites(),

  reducers: {
    addFavorite: (state, action) => {
      const exists = state.find(
        (item) => item.id === action.payload.id
      );

      if (!exists) {
        state.push(action.payload);

        saveFavorites(state);
      }
    },

    removeFavorite: (state, action) => {
      const updatedFavorites = state.filter(
        (item) => item.id !== action.payload
      );

      saveFavorites(updatedFavorites);

      return updatedFavorites;
    },
  },
});

export const {
  addFavorite,
  removeFavorite,
} = favoriteSlice.actions;

export default favoriteSlice.reducer;