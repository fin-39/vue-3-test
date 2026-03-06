import { defineStore } from 'pinia';

const STORAGE_KEY_PREFIX = 'todoFavorites:';

function loadFavorites(userId: number): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PREFIX + userId);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as number[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveFavorites(userId: number, ids: number[]) {
  try {
    localStorage.setItem(STORAGE_KEY_PREFIX + userId, JSON.stringify(ids));
  } catch {
    // Ignore storage write errors (e.g. quota exceeded)
  }
}

export const useFavoritesStore = defineStore('favorites', {
  state: () => ({
    currentUserId: null as number | null,
    favoriteIds: [] as number[],
  }),
  actions: {
    setUserId(userId: number | null) {
      this.currentUserId = userId;
      this.favoriteIds = userId != null ? loadFavorites(userId) : [];
    },
    toggleFavorite(id: number) {
      if (this.currentUserId == null) return;
      const exists = this.favoriteIds.includes(id);
      if (exists) {
        this.favoriteIds = this.favoriteIds.filter((item) => item !== id);
      } else {
        this.favoriteIds = [...this.favoriteIds, id];
      }
      saveFavorites(this.currentUserId, this.favoriteIds);
    },
  },
  getters: {
    isFavorite: (state) => {
      return (id: number) => {
        if (state.currentUserId == null) return false;
        return state.favoriteIds.includes(id);
      };
    },
  },
});
