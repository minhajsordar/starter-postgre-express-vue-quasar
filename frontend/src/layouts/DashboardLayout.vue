<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const router = useRouter();
const auth = useAuthStore();
const drawer = ref(true);

onMounted(() => {
  auth.loadFromStorage();
  auth.validate();
});

const logout = () => {
  auth.logout();
  router.push({ name: "login" });
};
</script>

<template>
  <q-layout view="hHh Lpr lFf">
    <q-header elevated class="bg-primary text-white">
      <q-toolbar>
        <q-btn flat dense round icon="menu" @click="drawer = !drawer" />
        <q-toolbar-title>Starter App</q-toolbar-title>
        <div class="q-mr-sm" v-if="auth.user">{{ auth.user.name }}</div>
        <q-btn flat dense round icon="logout" @click="logout" />
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawer" show-if-above bordered>
      <q-list>
        <q-item clickable :to="{ name: 'dashboard' }" exact>
          <q-item-section avatar><q-icon name="dashboard" /></q-item-section>
          <q-item-section>Dashboard</q-item-section>
        </q-item>
        <q-item clickable :to="{ name: 'items' }">
          <q-item-section avatar><q-icon name="inventory_2" /></q-item-section>
          <q-item-section>Items</q-item-section>
        </q-item>
      </q-list>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>
