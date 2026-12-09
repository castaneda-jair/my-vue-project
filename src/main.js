import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router";

import { createPinia } from "pinia";
import piniaPluginPersisteSta from "pinia-plugin-persistedstate";

const pinia = createPinia();

pinia.use(piniaPluginPersisteSta);

const application = createApp(App);

application.use(router);
application.use(pinia);
application.mount("#app");
