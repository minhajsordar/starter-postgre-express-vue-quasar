import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/login",
      name: "login",
      component: () => import("@/pages/LoginPage.vue"),
    },
    {
      path: "/",
      component: () => import("@/layouts/DashboardLayout.vue"),
      meta: { requiresAuth: true },
      children: [
        {
          path: "",
          name: "dashboard",
          component: () => import("@/pages/DashboardPage.vue"),
        },
        {
          path: "items",
          name: "items",
          component: () => import("@/pages/ItemsPage.vue"),
        },
      ],
    },
  ],
});

// Route guard: bounce to /login when not authenticated.
router.beforeEach((to) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isLoggedIn()) {
    return { name: "login" };
  }
  if (to.name === "login" && auth.isLoggedIn()) {
    return { name: "dashboard" };
  }
});

export default router;
