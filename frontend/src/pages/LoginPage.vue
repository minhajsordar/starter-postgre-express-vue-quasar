<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useQuasar } from "quasar";
import { useAuthStore } from "@/stores/authStore";

const router = useRouter();
const $q = useQuasar();
const auth = useAuthStore();

const mode = ref("login"); // login | register
const name = ref("");
const email = ref("");
const password = ref("");
const loading = ref(false);

const submit = async () => {
  loading.value = true;
  try {
    if (mode.value === "login") {
      await auth.login(email.value, password.value);
    } else {
      await auth.register({
        name: name.value,
        email: email.value,
        password: password.value,
      });
    }
    router.push({ name: "dashboard" });
  } catch (err) {
    $q.notify({
      type: "negative",
      message: err.response?.data?.message || "Something went wrong",
    });
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <q-layout view="lHh Lpr lFf">
    <q-page-container>
      <q-page class="flex flex-center bg-grey-2">
        <q-card style="width: 360px" class="q-pa-md">
          <q-card-section>
            <div class="text-h6">
              {{ mode === "login" ? "Sign in" : "Create account" }}
            </div>
          </q-card-section>
          <q-form @submit.prevent="submit">
            <q-card-section class="q-gutter-md">
              <q-input
                v-if="mode === 'register'"
                v-model="name"
                label="Name"
                outlined
                dense
              />
              <q-input v-model="email" type="email" label="Email" outlined dense />
              <q-input
                v-model="password"
                type="password"
                label="Password"
                outlined
                dense
              />
            </q-card-section>
            <q-card-actions vertical class="q-px-md q-pb-md">
              <q-btn
                type="submit"
                color="primary"
                :loading="loading"
                :label="mode === 'login' ? 'Login' : 'Register'"
              />
              <q-btn
                flat
                color="primary"
                class="q-mt-sm"
                :label="
                  mode === 'login'
                    ? 'Need an account? Register'
                    : 'Have an account? Login'
                "
                @click="mode = mode === 'login' ? 'register' : 'login'"
              />
            </q-card-actions>
          </q-form>
        </q-card>
      </q-page>
    </q-page-container>
  </q-layout>
</template>
