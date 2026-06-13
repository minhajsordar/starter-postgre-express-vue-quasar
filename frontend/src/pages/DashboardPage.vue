<script setup>
import { useAuthStore } from "@/stores/authStore";
const auth = useAuthStore();
</script>

<template>
  <q-page class="q-pa-md">
    <div class="text-h5 q-mb-md">Dashboard</div>
    <q-card flat bordered>
      <q-card-section>
        <div>Welcome{{ auth.user ? ", " + auth.user.name : "" }} 👋</div>
        <div class="text-grey-7 q-mt-sm">
          This is your starter. Open the Items page to see a full CRUD example,
          then copy the <code>item</code> module (backend) and
          <code>itemStore</code> (frontend) to build new features.
        </div>
      </q-card-section>
    </q-card>
  </q-page>
</template>
