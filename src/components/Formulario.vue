<script setup>
import { reactive, ref } from "vue";
import { useCharacterStore } from "../store/character.store";
import router from "../router";
const { characters, addCharacter } = useCharacterStore();

// const characters = ref([]);

// ref y reactive es lo mismo, la diferencia que reactive es mas para objetos
const character = reactive({
  name: "",
  level: 1,
  outfit: "",
});

const handleSubmitForm = (event) => {
  //event.preventDefault
  addCharacter(character);

  router.push({ name: "Home" });
};
</script>

<template>
  <h1>Add character</h1>

  <form @submit.prevent="handleSubmitForm" class="form">
    <label for="name">Name</label>
    <input v-model="character.name" type="text" id="name" />

    <label for="level">Level</label>
    <input v-model="character.level" type="number" id="level" />

    <label for="outfit">Outfit</label>
    <input v-model="character.outfit" type="text" id="outfit" />

    <button>Add</button>
  </form>

  <ul>
    Characters:

    <li v-for="c in characters" key="c">
      {{ c.name }} - {{ c.level }} - {{ c.outfit }}
    </li>
  </ul>
</template>

<style>
.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
