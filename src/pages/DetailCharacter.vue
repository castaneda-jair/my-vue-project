<script setup>
import { useRoute } from "vue-router";
import { useCharacterStore } from "../store/character.store";
import { computed } from "vue";

const router = useRoute();

//const pathName = router.params?.characterName || null;
const pathName = computed(() => router.params.characterName);
const { characters } = useCharacterStore();

const character = computed(() =>
  characters.find((c) => c.name === pathName.value),
);

const similarCharacters = computed(() =>
  characters.filter(
    (c) =>
      c.name !== pathName.value &&
      c.name.toLowerCase().includes(pathName.value.toLowerCase()),
  ),
);
</script>

<template>
  <h2 v-if="!character">No se encontró un personaje.</h2>
  <div v-else>
    <h1>detial</h1>
    <p>{{ character.name }}</p>
    <p>{{ character.level }}</p>
    <p>{{ character.outfit }}</p>
  </div>

  <hr />

  <ul>
    <h1>Recomendaciones</h1>
    <li v-for="character in similarCharacters" :key="character.name">
      <router-link
        :to="{
          name: 'DetailCharacter',
          params: {
            characterName: character.name,
          },
        }"
        >{{ character.name }}</router-link
      >
    </li>
  </ul>
</template>
