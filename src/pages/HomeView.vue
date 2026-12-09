<script setup>
import { useCharacterStore } from "../store/character.store";

const { characters } = useCharacterStore();
</script>

<template>
  <h1>Home View</h1>

  <ul>
    <li v-for="character in characters" :key="character.name">
      <h3>
        <router-link
          :to="{
            name: 'DetailCharacter',
            params: {
              characterName: character.name,
            },
          }"
          >{{ character.name }}</router-link
        >
      </h3>
      <p>
        Level: {{ character.level }} <br />
        Oufit{{ character.outfit }}
      </p>
    </li>
  </ul>
</template>
