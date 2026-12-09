import { defineStore } from "pinia";
import { ref } from "vue";

const CHARACATERS_FLAT = ["yuzuha", "alice", "yufufu", "yixuan", "miyabi"].map(
  (c) => {
    return {
      name: c,
      level: 1,
      outfit: "standar",
    };
  },
);

export const useCharacterStore = defineStore(
  "character_store",
  () => {
    const characters = ref(CHARACATERS_FLAT);

    const addCharacter = (character) => {
      characters.value.push({ ...character });
    };

    return { characters: characters, addCharacter: addCharacter };
  },
  {
    persist: true,
  },
);
