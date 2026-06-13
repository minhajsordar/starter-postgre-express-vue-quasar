import { createApp } from "vue";
import { createPinia } from "pinia";
import { Quasar, Loading, Dialog, Notify } from "quasar";

import App from "@/App.vue";
import router from "@/router";

import "@quasar/extras/roboto-font/roboto-font.css";
import "@quasar/extras/material-icons/material-icons.css";
import "quasar/src/css/index.sass";
import "@/assets/main.css";

const app = createApp(App);

app.use(Quasar, {
  plugins: { Loading, Dialog, Notify },
});
app.use(createPinia());
app.use(router);

app.mount("#app");
