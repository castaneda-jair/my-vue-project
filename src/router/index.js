import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../pages/HomeView.vue";
import ContentView from "../pages/ContentView.vue";
import CharacterView from "../pages/CharacterView.vue";
import DetailCharacter from "../pages/DetailCharacter.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "Home",
      component: HomeView,
    },
    {
      path: "/content",
      name: "Content",
      component: ContentView,
    },
    {
      path: "/character",
      name: "Character",
      component: CharacterView,
    },
    {
      path: "/character/:characterName",
      name: "DetailCharacter",
      component: DetailCharacter,
    },
  ],
});

export default router;
