import { defineStore } from "pinia";

export const useUiStore = defineStore("ui", {
  state: () => ({
    loadingCount: 0,
    error: null as string | null,
  }),

  actions: {
    startLoading() {
      this.loadingCount++;
    },

    stopLoading() {
      if (this.loadingCount > 0) {
        this.loadingCount--;
      }
    },

    setError(message: string | null) {
      this.error = message;
    },
  },

  getters: {
    isLoading: (state) => state.loadingCount > 0,

    errorMessage: (state) => state.error,
  },
});
