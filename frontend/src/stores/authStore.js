import { defineStore } from "pinia";
import { ref } from "vue";
import { api } from "@/boot/axios";
import { setToken, getToken, removeToken } from "@/utils/token";

export const useAuthStore = defineStore("auth", () => {
  const user = ref(null);

  const loadFromStorage = () => {
    const cached = localStorage.getItem("auth-user");
    if (cached) user.value = JSON.parse(cached);
  };

  const persist = (u, token) => {
    user.value = u;
    localStorage.setItem("auth-user", JSON.stringify(u));
    setToken("token", token);
  };

  const login = async (email, password) => {
    const { data } = await api.post("/api/user/auth/login", { email, password });
    persist(data.data.user, data.data.token);
    return data.data.user;
  };

  const register = async (payload) => {
    const { data } = await api.post("/api/user/auth/register", payload);
    persist(data.data.user, data.data.token);
    return data.data.user;
  };

  // Verify the stored token is still valid on app boot.
  const validate = async () => {
    if (!getToken("token")) return false;
    try {
      const { data } = await api.post("/api/user/auth/validate");
      user.value = data.data.user;
      localStorage.setItem("auth-user", JSON.stringify(user.value));
      return true;
    } catch {
      logout();
      return false;
    }
  };

  const logout = () => {
    user.value = null;
    localStorage.removeItem("auth-user");
    removeToken("token");
  };

  const isLoggedIn = () => !!getToken("token");

  return { user, loadFromStorage, login, register, validate, logout, isLoggedIn };
});
